---
doc_type: short
full_text: sources/2249 - SearchAD - Large-Scale Rare Image Retrieval Dataset for Autonomous Driving.md
---

# 2249. SearchAD: Large-Scale Rare Image Retrieval Dataset for Autonomous Driving

**Source type:** CVPR 2026 accepted paper
**Paper title:** SearchAD: Large-Scale Rare Image Retrieval Dataset for Autonomous Driving
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Embacher_SearchAD_Large-Scale_Rare_Image_Retrieval_Dataset_for_Autonomous_Driving_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Embacher_SearchAD_Large-Scale_Rare_Image_Retrieval_Dataset_for_Autonomous_Driving_CVPR_2026_paper.pdf

## Abstract-backed summary

Retrieving rare and safety-critical driving scenarios from large-scale datasets is essential for
building robust autonomous driving (AD) systems. As dataset sizes continue to grow, the key
challenge shifts from collecting more data to efficiently identifying the most relevant samples. We
introduce SearchAD, a large-scale rare image retrieval dataset for AD containing over 423k frames
drawn from 11 established datasets. SearchAD provides high-quality manual annotations of more than
513k bounding boxes covering 90 rare categories. It specifically targets the "needle-in-a-haystack"
problem of locating extremely rare classes, with some appearing fewer than 50 times across the
entire dataset. Unlike existing benchmarks, which focused on instance-level retrieval, SearchAD
emphasizes semantic image retrieval with a well-defined data split, enabling text-to-image and
image-to-image retrieval, few-shot learning, and fine-tuning of multi-modal retrieval models.
Comprehensive evaluations show that text-based methods outperform image-based ones due to stronger
inherent semantic grounding. While models directly aligning spatial visual features with language
achieve the best zero-shot results, and our fine-tuning baseline significantly improves performance,
absolute retrieval capabilities remain unsatisfactory. With a held-out test set on a public
benchmark server, SearchAD establishes the first large-scale dataset for retrieval-driven data
curation and long-tail perception research in AD: https://iis-esslingen.github.io/searchad/

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/few-shot-learning|Few-Shot Learning]]
- [[concepts/multimodal-image-retrieval|Multimodal Image Retrieval]]
- [[concepts/multimodal-retrieval-augmented-generation|Multimodal Retrieval-Augmented Generation]]

## Source note

- [[sources/2249 - SearchAD - Large-Scale Rare Image Retrieval Dataset for Autonomous Driving]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Embacher, Felix, Uhrig, Jonas, Cordts, Marius, Enzweiler, Markus

