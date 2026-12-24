---
layout: archive
lang: en
permalink: /
title: "About Me"
description: "Xiang Chen is an associate researcher at Zhongguancun Academy studying spatial intelligence, AI for physical simulation, and inverse design."
show_title: false
author_profile: true
redirect_from:
  - /about/
  - /about.html
---

# Associate Researcher at Zhongguancun Academy
My current research interests include:
- Spatial Intelligence: AI-driven 3D geometric representations, data-physics hybrid modeling, and their applications in 2C (world models) and 2B (CAD/CAE) scenarios
- STEM foundation models, multimodal models, generative models, inverse design and agentic workflows
- Physics of AI

# 2017–2025, Huawei Noah's Ark Lab
My research focused on using AI and optimization algorithms for data-driven modeling, simulation, optimization, and control. The outcomes have been widely deployed across Huawei business units, including ICT, CBG, HiSilicon, Computing, Car, etc.

From an application perspective, our research targets can be broadly categorized into two types:
- Complex industrial systems: sensing, modeling, parameter optimization, and optimal control for cellular networks, data center networks, optical communication and sensing, home environments, computing clusters, power grids, etc. These systems often lack mechanistic models, or mechanistic models are only qualitatively accurate. We typically model them with strongly data-driven approaches embedded with domain expertise.
- Simple physical systems: surrogate simulation and inverse design in domains such as antennas, structures, materials, and circuits. Mechanistic models align well with real systems. We can use the language of numerical computation to integrate mechanistic and data-driven models.

From a research perspective, we proposed the first learning-based end-to-end PDE mesh movement optimization method, and designed the first end-to-end differentiable quantum transport simulator capable of handling semiconductor device optimization problems with tens of thousands of degrees of freedom. My overall understanding of Deep Learning for Science (<font color="darkred">marked red</font> are our works):

<div class="table-scroll" tabindex="0" role="region" aria-label="Deep Learning for Science comparison" data-hint="↔ Scroll horizontally to see the full table">
<table>
  <thead>
    <tr>
      <th style="text-align: center;"></th>
      <th></th>
      <th style="text-align: center;">Atomic Scale<br>(physics, chemistry, materials, biology)</th>
      <th style="text-align: center;">Continuum Scale (PDE)<br>(EM/mechanical waves, structures, fluids, heat)</th>
      <th style="text-align: center;">Component/System Scale<br>(circuits, robotics, etc.)</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td style="text-align: center;" rowspan="3"><b>Direct Problems</b></td>
      <td><b>AI-based numerical solvers</b><br>Pros: can solve problems intractable for traditional methods<br>Cons: no guaranteed accuracy or convergence</td>
      <td style="text-align: center;">PauliNet<br>FermiNet<br><a href="https://proceedings.neurips.cc/paper_files/paper/2023/hash/969c14957c0df5ce2db642b3a5fa985c-Abstract-Conference.html" style="color: darkred;">SCGLED</a></td>
      <td style="text-align: center;">PINN<br>Deep Ritz<br><a href="https://journal.hep.com.cn/csiam-am/EN/10.4208/csiam-am.SO-2022-0014" style="color: darkred;">BINet</a></td>
      <td></td>
    </tr>
    <tr>
      <td><b>AI-based surrogate simulators</b><br>Pros: orders-of-magnitude speedup<br>Cons: no guaranteed accuracy</td>
      <td style="text-align: center;">AlphaFold<br>DeePMD<br>Graphormer</td>
      <td style="text-align: center;">FNO<br>DeepONet<br>MeshGraphNet<br><a href="https://link.springer.com/article/10.1007/s40304-023-00338-6" style="color: darkred;">BI-GreenNet</a></td>
      <td style="text-align: center;">NeuralODE<br>DeLan<br>HamiltonianNN</td>
    </tr>
    <tr>
      <td><b>AI-assisted traditional solvers</b><br>Pros: compatible with existing workflows<br>Cons: relatively marginal gains</td>
      <td></td>
      <td style="text-align: center;">MgNet<br><a href="https://proceedings.neurips.cc/paper_files/paper/2022/hash/2f88d8061f12abae9d14d376fd69c933-Abstract.html" style="color: darkred;">M2N</a></td>
      <td style="text-align: center;">HyperSolver<br><a href="https://neurips.cc/virtual/2021/34235" style="color: darkred;">CINN</a></td>
    </tr>
    <tr>
      <td style="text-align: center;" rowspan="2"><b>Inverse Problems</b></td>
      <td><b>Differentiable physics models</b><br>Pros: no data or training required; forward numerics remain strictly correct<br>Cons: forward simulation is not accelerated</td>
      <td style="text-align: center;">jax-md<br>DQC<br><a href="https://journals.aps.org/prb/abstract/10.1103/PhysRevB.108.195143" style="color: darkred;">AD-NEGF</a></td>
      <td style="text-align: center;">jax-cfd<br>PhiFlow<br><font color="darkred">AD-FDTD</font></td>
      <td style="text-align: center;">brax<br>lcp-physics</td>
    </tr>
    <tr>
      <td><b>Inverse operators / generative models</b><br>Pros: obtain inverse solutions extremely efficiently<br>Cons: no guaranteed correctness</td>
      <td style="text-align: center;">GeoDiff<br>MatterGen<br>RFdiffusion</td>
      <td style="text-align: center;">NIO<br>PDE-Net</td>
      <td></td>
    </tr>
  </tbody>
</table>
</div>

# 2008–2017, B.S. and Ph.D., Department of Electronic Engineering, Tsinghua University
- Resource Allocation and Optimal Scheduling in Communication Systems
- Network Information Theory and Network Coding
