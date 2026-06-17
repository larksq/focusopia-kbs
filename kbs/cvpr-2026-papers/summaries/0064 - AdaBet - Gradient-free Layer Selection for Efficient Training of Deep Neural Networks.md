---
doc_type: short
full_text: sources/0064 - AdaBet - Gradient-free Layer Selection for Efficient Training of Deep Neural Networks.md
---

# 0064. AdaBet: Gradient-free Layer Selection for Efficient Training of Deep Neural Networks

**Source type:** CVPR 2026 accepted paper
**Paper title:** AdaBet: Gradient-free Layer Selection for Efficient Training of Deep Neural Networks
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Tenison_AdaBet_Gradient-free_Layer_Selection_for_Efficient_Training_of_Deep_Neural_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Tenison_AdaBet_Gradient-free_Layer_Selection_for_Efficient_Training_of_Deep_Neural_CVPR_2026_paper.pdf

## Abstract-backed summary

To utilize pre-trained neural networks on edge and mobile devices, we often require efficient
adaptation to user-specific runtime data distributions while operating under limited compute and
memory resources. On-device retraining with a target dataset can facilitate such adaptations;
however, it remains impractical due to the increasing depth of modern neural nets, as well as the
computational overhead associated with gradient-based optimization across all layers. Current
approaches reduce training cost by selecting a subset of layers for retraining; however, they rely
on labeled data, at least one full-model backpropagation, or server-side meta-training, limiting
their suitability for constrained devices. We introduce AdaBet, a gradient-free layer selection
approach to rank important layers, followed by important channels of these layers, by analyzing
topological features of their activation spaces through Betti Numbers and using forward passes
alone. AdaBet allows selecting layers and channels with high learning capacity, which are important
for retraining and adaptation, without requiring labels or gradients. Evaluating AdaBet on sixteen
pairs of benchmark models and datasets shows AdaBet achieves an average gain of 2.5% more
classification accuracy over gradient-based baselines while reducing average peak memory consumption
by 40%. We open-source our code at https://github.com/Nokia-Bell-Labs/efficient_layer_selection

## Key concepts

- [[concepts/test-time-adaptation|Test-Time Adaptation]]

## Source note

- [[sources/0064 - AdaBet - Gradient-free Layer Selection for Efficient Training of Deep Neural Networks]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Tenison, Irene, Chatterjee, Soumyajit, Kawsar, Fahim, Malekzadeh, Mohammad

