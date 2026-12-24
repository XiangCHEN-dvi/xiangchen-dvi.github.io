---
layout: archive
lang: zh-CN
permalink: /zh/
title: "关于我"
description: "陈祥，北京中关村学院副研究员，研究空间智能、三维几何表征、物理仿真与逆向设计。本页介绍在中关村学院、华为诺亚方舟实验室和清华大学的研究经历。"
show_title: false
author_profile: true
---

# 现任北京中关村学院副研究员
目前的研究兴趣包括：
- 空间智能：AI 驱动的三维几何表征、数据与机理混合驱动的物理建模，及其在2C（世界模型）与2B（CAD/CAE）场景中的应用
- 面向STEM的基础模型、多模态模型、生成模型、逆向设计、智能体
- Physics of AI

# 2017-2025年，曾就职于华为诺亚方舟实验室
主要研究如何利用人工智能与优化算法进行数据驱动的建模、仿真、优化与控制，相关成果已在华为通信、终端、芯片、计算、车等业务场景广泛落地。

从应用角度，我们的研究对象大致可以分为两类：
- 复杂工业系统：蜂窝网络、数据中心网络、光通信光传感、家庭环境、计算集群、电网等系统的感知、建模、参数优化与最优控制。没有机理模型或机理模型仅定性准确。通常使用强数据驱动+专家先验嵌入的方式建模。
- 简单物理系统：天线、结构、材料、电路等领域的代理仿真与逆向设计。机理模型和实际系统对应良好。可以使用数值计算的语言，深度融合机理和数据驱动模型。

从研究角度，我们提出了首个基于学习的端到端的PDE网格移动优化方法；设计了首个端到端可微分的量子输运仿真器，可处理上万自由度的半导体器件优化问题。我对 Deep Learning for Science 的整体理解（<font color="darkred">标红</font>为我们的工作）：

<div class="table-scroll" tabindex="0" role="region" aria-label="科学深度学习方法对比" data-hint="↔ 左右滑动查看完整表格">
<table>
  <thead>
    <tr>
      <th style="text-align: center;"></th>
      <th></th>
      <th style="text-align: center;">原子级<br>（物理、化学、材料、生物）</th>
      <th style="text-align: center;">连续介质级（PDE）<br>（电磁波/机械波、结构、流体、热）</th>
      <th style="text-align: center;">部件/系统级<br>（电路、机器人等）</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td style="text-align: center;" rowspan="3"><b>仿真求解<br>（正问题）</b></td>
      <td><b>基于AI的数值求解器</b><br>优点：可以求解传统方法解不了的问题<br>缺点：不保证精度、收敛性</td>
      <td style="text-align: center;">PauliNet<br>FermiNet<br><a href="https://proceedings.neurips.cc/paper_files/paper/2023/hash/969c14957c0df5ce2db642b3a5fa985c-Abstract-Conference.html" style="color: darkred;">SCGLED</a></td>
      <td style="text-align: center;">PINN<br>Deep Ritz<br><a href="https://journal.hep.com.cn/csiam-am/EN/10.4208/csiam-am.SO-2022-0014" style="color: darkred;">BINet</a></td>
      <td></td>
    </tr>
    <tr>
      <td><b>基于AI的代理仿真器</b><br>优点：跨数量级加速<br>缺点：不保证精度</td>
      <td style="text-align: center;">AlphaFold<br>DeePMD<br>Graphormer</td>
      <td style="text-align: center;">FNO<br>DeepONet<br>MeshGraphNet<br><a href="https://link.springer.com/article/10.1007/s40304-023-00338-6" style="color: darkred;">BI-GreenNet</a></td>
      <td style="text-align: center;">NeuralODE<br>DeLan<br>HamiltonianNN</td>
    </tr>
    <tr>
      <td><b>AI辅助的传统求解器</b><br>优点：适配原本业务流程<br>缺点：增益比较边缘</td>
      <td></td>
      <td style="text-align: center;">MgNet<br><a href="https://proceedings.neurips.cc/paper_files/paper/2022/hash/2f88d8061f12abae9d14d376fd69c933-Abstract.html" style="color: darkred;">M2N</a></td>
      <td style="text-align: center;">HyperSolver<br><a href="https://neurips.cc/virtual/2021/34235" style="color: darkred;">CINN</a></td>
    </tr>
    <tr>
      <td style="text-align: center;" rowspan="2"><b>设计优化<br>（逆问题）</b></td>
      <td><b>可微物理模型</b><br>优点：无需数据和训练，前向数值严格正确<br>缺点：前向仿真不加速</td>
      <td style="text-align: center;">jax-md<br>DQC<br><a href="https://journals.aps.org/prb/abstract/10.1103/PhysRevB.108.195143" style="color: darkred;">AD-NEGF</a></td>
      <td style="text-align: center;">jax-cfd<br>PhiFlow<br><font color="darkred">AD-FDTD</font></td>
      <td style="text-align: center;">brax<br>lcp-physics</td>
    </tr>
    <tr>
      <td><b>逆算子/生成模型</b><br>优点：极高效获得反问题的解<br>缺点：不保证正确性</td>
      <td style="text-align: center;">GeoDiff<br>MatterGen<br>RFdiffusion</td>
      <td style="text-align: center;">NIO<br>PDE-Net</td>
      <td></td>
    </tr>
  </tbody>
</table>
</div>

# 2008-2017年，于清华大学电子工程系取得本科和博士学位
- 通信系统中的资源分配与最优调度问题
- 网络信息论与网络编码
