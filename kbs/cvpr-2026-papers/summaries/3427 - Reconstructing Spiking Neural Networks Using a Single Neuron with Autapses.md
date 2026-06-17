---
doc_type: short
full_text: sources/3427 - Reconstructing Spiking Neural Networks Using a Single Neuron with Autapses.md
---

# 3427. Reconstructing Spiking Neural Networks Using a Single Neuron with Autapses

**Source type:** CVPR 2026 accepted paper
**Paper title:** Reconstructing Spiking Neural Networks Using a Single Neuron with Autapses
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Cai_Reconstructing_Spiking_Neural_Networks_Using_a_Single_Neuron_with_Autapses_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Cai_Reconstructing_Spiking_Neural_Networks_Using_a_Single_Neuron_with_Autapses_CVPR_2026_paper.pdf

## Abstract-backed summary

Spiking neural networks (SNNs) are promising for neuromorphic computing, but high-performing models
still rely on dense multilayer architectures with substantial communication and state-storage costs.
Inspired by autapses, we propose TDA-SNN, a framework that reconstructs SNN architectures using a
single leaky integrate-and-fire neuron with time-delayed autapses and a prototype-learning-based
training strategy. By reorganizing internal temporal states, TDA-SNN can realize reservoir,
multilayer perceptron, and convolution-like spiking architectures within a unified framework.
Experiments on sequential, event-based, and image benchmarks show competitive performance in
reservoir and MLP settings, while convolutional results reveal a clear space--time trade-off.
Compared with standard SNNs, TDA-SNN greatly reduces neuron count and state memory while increasing
per-neuron information capacity, at the cost of additional temporal latency in extreme single-neuron
settings. These findings highlight the potential of temporally multiplexed single-neuron models as
compact computational units for brain-inspired computing.

## Key concepts

- [[concepts/event-cameras|Event Cameras]]

## Source note

- [[sources/3427 - Reconstructing Spiking Neural Networks Using a Single Neuron with Autapses]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Cai, Wuque, Sun, Hongze, Tang, Quan, Mao, Shifeng, Wang, Zhenxing, He, Jiayi, Chen, Duo, Yao, Dezhong, Guo, Daqing

