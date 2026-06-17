---
doc_type: short
full_text: sources/0014 - Unique Lives, Shared World - Learning from Single-Life Videos.md
---

# 0014. Unique Lives, Shared World: Learning from Single-Life Videos

**Source type:** CVPR 2026 accepted paper
**Paper title:** Unique Lives, Shared World: Learning from Single-Life Videos
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Han_Unique_Lives_Shared_World_Learning_from_Single-Life_Videos_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Han_Unique_Lives_Shared_World_Learning_from_Single-Life_Videos_CVPR_2026_paper.pdf

## Abstract-backed summary

We introduce the "single-life" learning paradigm, where we train a distinct vision model exclusively
on egocentric videos captured by one individual. We leverage the multiple viewpoints naturally
captured within a single life to learn a visual encoder in a self-supervised manner. Our experiments
demonstrate three key findings. First, models trained independently on different lives develop a
highly aligned geometric understanding. We demonstrate this by training visual encoders on distinct
datasets each capturing a different life, both indoors and outdoors, as well as introducing a novel
cross-attention-based metric to quantify the functional alignment of the internal representations
developed by different models. Second, we show that single-life models learn generalizable geometric
representations that effectively transfer to downstream tasks, such as depth estimation, in unseen
environments. Third, we demonstrate that training on up to 30 hours from one week of the same
person's life leads to comparable performance to training on 30 hours of diverse web data,
highlighting the strength of single-life representation learning. Overall, our results establish
that the shared structure of the world, both leads to consistency in models trained on individual
lives, and provides a powerful signal for visual representation learning.

## Key concepts

- [[concepts/depth-estimation|Depth Estimation]]
- [[concepts/self-supervised-learning|Self-Supervised Learning]]
- [[concepts/self-supervised-video-learning|Self-Supervised Video Learning]]

## Source note

- [[sources/0014 - Unique Lives, Shared World - Learning from Single-Life Videos]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Han, Tengda, Ebrahimi, Sayna, Gokay, Dilara, Ku, Li Yang, Ovsjanikov, Maks, Babukova, Iva, Zoran, Daniel, Patraucean, Viorica, Carreira, Joao, Zisserman, Andrew, Damen, Dima

