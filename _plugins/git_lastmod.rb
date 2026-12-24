# frozen_string_literal: true

require "open3"

# jekyll-sitemap reads last_modified_at from each HTML page.
module GitLastmod
  module_function

  def git(root, *args)
    output, error, status = Open3.capture3("git", *args, chdir: root)
    raise "git #{args.first}: #{error.strip}" unless status.success?

    output.strip
  end

  def apply(site)
    root = site.source
    if git(root, "rev-parse", "--is-shallow-repository") == "true"
      Jekyll.logger.warn "Sitemap:", "Incomplete Git history; omitting automatic lastmod."
      return
    end

    times = Hash.new do |cache, path|
      # Checkout timestamps are not content dates. Use mtime only for local edits.
      dirty = !git(root, "status", "--porcelain", "--", path).empty?
      cache[path] = if dirty
                      File.mtime(File.join(root, path)).utc
                    else
                      stamp = git(root, "log", "-1", "--format=%ct", "--", path)
                      Time.at(Integer(stamp)).utc unless stamp.empty?
                    end
    end

    site.pages.each do |page|
      next unless page.path.start_with?("_pages/") && page.output_ext == ".html"
      next if page.data["sitemap"] == false || page.data["last_modified_at"]

      sources = [page.path] + Array(page.data["lastmod_sources"])
      page.data["last_modified_at"] = sources.map { |path| times[path] }.compact.max
    end
  rescue Errno::ENOENT, RuntimeError => e
    Jekyll.logger.warn "Sitemap:", "Cannot determine Git dates: #{e.message}"
  end
end

Jekyll::Hooks.register :site, :post_read do |site|
  GitLastmod.apply(site)
end
