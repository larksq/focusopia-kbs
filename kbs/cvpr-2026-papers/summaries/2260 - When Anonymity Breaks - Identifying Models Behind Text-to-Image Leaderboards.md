---
doc_type: short
full_text: sources/2260 - When Anonymity Breaks - Identifying Models Behind Text-to-Image Leaderboards.md
---

# 2260. When Anonymity Breaks: Identifying Models Behind Text-to-Image Leaderboards

**Source type:** CVPR 2026 accepted paper
**Paper title:** When Anonymity Breaks: Identifying Models Behind Text-to-Image Leaderboards
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Naseh_When_Anonymity_Breaks_Identifying_Models_Behind_Text-to-Image_Leaderboards_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Naseh_When_Anonymity_Breaks_Identifying_Models_Behind_Text-to-Image_Leaderboards_CVPR_2026_paper.pdf

## Abstract-backed summary

Text-to-image (T2I) models are increasingly popular, producing a large share of AI-generated images
online. To compare model quality, voting-based leaderboards have become the standard, relying on
anonymized model outputs for fairness. In this work, we show that such anonymity can be easily
broken. We find that generations from each T2I model form distinctive clusters in the image
embedding space, enabling accurate deanonymization without prompt control or training data. Using 22
models and 280 prompts (150K images), our centroid-based method achieves high accuracy and reveals
systematic model-specific signatures. We further introduce a prompt-level distinguishability metric
and conduct large-scale analyses showing how certain prompts can lead to near-perfect
distinguishability. Our findings expose fundamental security flaws in T2I leaderboards and motivate
stronger anonymization defenses.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/2260 - When Anonymity Breaks - Identifying Models Behind Text-to-Image Leaderboards]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Naseh, Ali, Suri, Anshuman, Peng, Yuefeng, Chaudhari, Harsh, Oprea, Alina, Houmansadr, Amir

