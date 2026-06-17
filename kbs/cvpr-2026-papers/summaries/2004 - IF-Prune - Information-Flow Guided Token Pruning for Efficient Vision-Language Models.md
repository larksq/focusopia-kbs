---
doc_type: short
full_text: sources/2004 - IF-Prune - Information-Flow Guided Token Pruning for Efficient Vision-Language Models.md
---

# 2004. IF-Prune: Information-Flow Guided Token Pruning for Efficient Vision-Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** IF-Prune: Information-Flow Guided Token Pruning for Efficient Vision-Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Sun_IF-Prune_Information-Flow_Guided_Token_Pruning_for_Efficient_Vision-Language_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Sun_IF-Prune_Information-Flow_Guided_Token_Pruning_for_Efficient_Vision-Language_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Vision-language models (VLMs) with dynamic resolution vision encoders achieve strong performance,
but face significant efficiency challenges due to long input sequences. A common approach is to
assess the importance of tokens and prune those that are less informative. Recent methods utilizing
a small VLM to provide the importance map of visual tokens have outperformed existing rule-based and
similarity-driven pruning approaches, particularly under high pruning ratios. However, directly
using the small VLM remains unreliable, as it utilizes the aggregated visual attention weights as
importance score, which can lead to noisy guidance if the generated tokens are incorrect.To address
this, we invert the approach by having it detect non-informative visual tokens according to the
user's input query. By adding a variational information bottleneck in the small VLM, we can
approximate the entropy of each visual token as pruning guidance. Such a posteriori-guided pruning
method allows the large VLM to retain its reasoning capacity with improved efficiency. Extensive
experiments on eight benchmarks demonstrate the effectiveness of our approach. With only 5% of
visual tokens retained, the large VLM preserves 95% of its original performance, outperforming the
state of the art by 8%.

## Key concepts

- [[concepts/efficient-vision-language-models|Efficient Vision-Language Models]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-token-pruning|Visual Token Pruning]]

## Source note

- [[sources/2004 - IF-Prune - Information-Flow Guided Token Pruning for Efficient Vision-Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Sun, Guohao, Wang, Yufei, Ma, Sizhuo, Xie, Yuege, Cheng, Yuting, Tao, Zhiqiang, Wang, Jian

