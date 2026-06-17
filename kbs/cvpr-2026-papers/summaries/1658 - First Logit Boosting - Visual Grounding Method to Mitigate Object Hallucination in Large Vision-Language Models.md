---
doc_type: short
full_text: sources/1658 - First Logit Boosting - Visual Grounding Method to Mitigate Object Hallucination in Large Vision-Language Models.md
---

# 1658. First Logit Boosting: Visual Grounding Method to Mitigate Object Hallucination in Large Vision-Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** First Logit Boosting: Visual Grounding Method to Mitigate Object Hallucination in Large Vision-Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ha_First_Logit_Boosting_Visual_Grounding_Method_to_Mitigate_Object_Hallucination_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ha_First_Logit_Boosting_Visual_Grounding_Method_to_Mitigate_Object_Hallucination_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent Large Vision-Language Models (LVLMs) have demonstrated remarkable performance across various
multimodal tasks that require understanding both visual and linguistic inputs. However, object
hallucination -- the generation of nonexistent objects in answers -- remains a persistent challenge.
Although several approaches such as retraining and external grounding methods have been proposed to
mitigate this issue, they still suffer from high data costs or structural complexity. Training-free
methods such as Contrastive Decoding (CD) are more cost-effective, avoiding additional training or
external models, but still suffer from long-term decay, where visual grounding weakens and language
priors dominate as the generation progresses. In this paper, we propose First Logit Boosting (FLB),
a simple yet effective training-free technique designed to alleviate long-term decay in LVLMs. FLB
stores the logit of the first generated token and adds it to subsequent token predictions,
effectively mitigating long-term decay of visual information. We observe that FLB (1) sustains the
visual information embedded in the first token throughout generation, and (2) suppresses
hallucinated words through the stabilizing effect of the "The" token. Experimental results show that
FLB significantly reduces object hallucination across various tasks, benchmarks, and backbone
models. Notably, it causes negligible inference overhead, making it highly applicable to real-time
multimodal systems. Code is available at https://github. com/jiwooha20/FLB

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-grounding|Visual Grounding]]

## Source note

- [[sources/1658 - First Logit Boosting - Visual Grounding Method to Mitigate Object Hallucination in Large Vision-Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ha, Jiwoo, Baek, Jongwoo, So, Jinhyun

