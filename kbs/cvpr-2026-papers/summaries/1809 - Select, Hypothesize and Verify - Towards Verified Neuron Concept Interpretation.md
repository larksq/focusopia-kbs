---
doc_type: short
full_text: sources/1809 - Select, Hypothesize and Verify - Towards Verified Neuron Concept Interpretation.md
---

# 1809. Select, Hypothesize and Verify: Towards Verified Neuron Concept Interpretation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Select, Hypothesize and Verify: Towards Verified Neuron Concept Interpretation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ji_Select_Hypothesize_and_Verify_Towards_Verified_Neuron_Concept_Interpretation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ji_Select_Hypothesize_and_Verify_Towards_Verified_Neuron_Concept_Interpretation_CVPR_2026_paper.pdf

## Abstract-backed summary

It is essential for understanding neural network decisions to interpret the functionality (also
known as concepts) of neurons. Existing approaches describe neuron concepts by generating natural
language descriptions, thereby advancing the understanding of the neural network's decision-making
mechanism. However, these approaches assume that each neuron has well-defined functions and provides
discriminative features for neural network decision-making. In fact, some neurons may be redundant
or may offer misleading concepts. Thus, the descriptions for such neurons may cause
misinterpretations of the factors driving the neural network's decisions. To address the issue, we
introduce a verification of neuron functions, which checks whether the generated concept highly
activates the corresponding neuron. Furthermore, we propose a Select-Hypothesize-Verify framework
for interpreting neuron functionality. This framework consists of: 1) selecting activation samples
that best capture a neuron's well-defined functional behavior through activation-distribution
analysis; 2) forming hypotheses about concepts for the selected neurons; and 3) verifying whether
the generated concepts accurately reflect the functionality of the neuron. Extensive experiments
show that our method produces more accurate neuron concepts. Our generated concepts activate the
corresponding neurons with a probability approximately 1.5 times that of the current
state-of-the-art method.

## Key concepts

- [[concepts/concept-based-interpretability|Concept-Based Interpretability]]

## Source note

- [[sources/1809 - Select, Hypothesize and Verify - Towards Verified Neuron Concept Interpretation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ji, ZeBin, Hu, Yang, Bi, Xiuli, Liu, Bo, Xiao, Bin

