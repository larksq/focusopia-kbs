---
doc_type: short
full_text: sources/1231 - When Do Models Actually Decide? Mapping the Layer-Wise Decision Timeline in Pretrained Neural Networks.md
---

# 1231. When Do Models Actually Decide? Mapping the Layer-Wise Decision Timeline in Pretrained Neural Networks

**Source type:** CVPR 2026 accepted paper
**Paper title:** When Do Models Actually Decide? Mapping the Layer-Wise Decision Timeline in Pretrained Neural Networks
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lee_When_Do_Models_Actually_Decide_Mapping_the_Layer-Wise_Decision_Timeline_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lee_When_Do_Models_Actually_Decide_Mapping_the_Layer-Wise_Decision_Timeline_CVPR_2026_paper.pdf

## Abstract-backed summary

Neural networks are often treated as monolithic black boxes that process all inputs uniformly
through all layers. However, researchers intuitively wonder: do simple images require all 50 layers
of ResNet-50, or is the prediction effectively decided much earlier? We investigate when pretrained
models make up their minds during a forward pass by training linear probes at each layer of ResNet
variants on ImageNet, without modifying the base model. Our findings reveal substantial
computational heterogeneity across architectures. We discover pronounced bimodal patterns with
distinct populations of early and late deciders: in deeper ResNets, 33--39% of samples stabilize
within the first third of the network, while 39--42% are assigned to the final 30% of depth; across
all three ResNets, the late fraction ranges from 39% to 54%. The decision layer is highly sensitive
to stability criteria, with mean depths increasing from 2.6--4.1 (k=1) to 9.0--10.0 (k=4). Linear
probe accuracy exhibits sharp jumps in final residual stages, reaching 73--75% for ResNet-50/101 and
65% for ResNet-18, indicating that semantic consolidation occurs late. These findings expose
computational heterogeneity in standard inference and clarify both the promise and the limits of
stability-based early exiting.

## Key concepts

- [[concepts/slam|SLAM]]

## Source note

- [[sources/1231 - When Do Models Actually Decide? Mapping the Layer-Wise Decision Timeline in Pretrained Neural Networks]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lee, Minhyeok

