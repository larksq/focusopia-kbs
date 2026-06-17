---
doc_type: source
venue: CVPR 2026
paper_index: 56
---

# 0056. Multimodal Protein Language Models for Enzyme Kinetic Parameters: From Substrate Recognition to Conformational Adaptation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_Multimodal_Protein_Language_Models_for_Enzyme_Kinetic_Parameters_From_Substrate_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_Multimodal_Protein_Language_Models_for_Enzyme_Kinetic_Parameters_From_Substrate_CVPR_2026_paper.pdf
- Authors: Wang, Fei, Zheng, Xinye, Li, Kun, Wei, Yanyan, Liu, Yuxin, Hu, Ganpeng, Bao, Tong, Yang, Jingwen
- Local PDF: not downloaded

## Linked summary

- [[summaries/0056 - Multimodal Protein Language Models for Enzyme Kinetic Parameters - From Substrate Recognition to Conformational Adaptation]]

## Concepts

- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/unsupervised-domain-adaptation|Unsupervised Domain Adaptation]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Predicting enzyme kinetic parameters quantifies how efficiently an enzyme catalyzes a specific
substrate under defined biochemical conditions. Canonical parameters such as the turnover number
(k_\text cat ), Michaelis constant (K_\text m ), and inhibition constant (K_\text i ) depend jointly
on the enzyme sequence, the substrate chemistry, and the conformational adaptation of the active
site during binding. Many learning pipelines simplify this process to a static compatibility problem
between the enzyme and substrate, fusing their representations through shallow operations and
regressing a single value. Such formulations overlook the staged nature of catalysis, which involves
both substrate recognition and conformational adaptation. In this regard, we reformulate kinetic
prediction as a staged multimodal conditional modeling problem and introduce the Enzyme-Reaction
Bridging Adapter (ERBA), which injects cross-modal information via fine-tuning into Protein Language
Models (PLMs) while preserving their biochemical priors. ERBA performs conditioning in two stages:
Molecular Recognition Cross-Attention (MRCA) first injects substrate information into the enzyme
representation to capture specificity; Geometry-aware Mixture-of-Experts (G-MoE) then integrates
active-site structure and routes samples to pocket-specialized experts to reflect induced fit. To
maintain semantic fidelity, Enzyme-Substrate Distribution Alignment (ESDA) enforces distributional
consistency within the PLM manifold in a reproducing kernel Hilbert space. Experiments across three
kinetic endpoints and multiple PLM backbones, ERBA delivers consistent gains and stronger
out-of-distribution performance compared with sequence-only and shallow-fusion baselines, offering a
biologically grounded route to scalable kinetic prediction and a foundation for adding cofactors,
mutations, and time-resolved structural cues.

