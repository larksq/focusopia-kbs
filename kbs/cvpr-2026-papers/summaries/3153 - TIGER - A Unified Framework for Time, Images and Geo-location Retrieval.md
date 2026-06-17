---
doc_type: short
full_text: sources/3153 - TIGER - A Unified Framework for Time, Images and Geo-location Retrieval.md
---

# 3153. TIGER: A Unified Framework for Time, Images and Geo-location Retrieval

**Source type:** CVPR 2026 accepted paper
**Paper title:** TIGER: A Unified Framework for Time, Images and Geo-location Retrieval
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Shatwell_TIGER_A_Unified_Framework_for_Time_Images_and_Geo-location_Retrieval_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Shatwell_TIGER_A_Unified_Framework_for_Time_Images_and_Geo-location_Retrieval_CVPR_2026_paper.pdf

## Abstract-backed summary

Many real-world applications in digital forensics, urban monitoring, and environmental analysis
require jointly reasoning about visual appearance, location, and time. Beyond standard
geo-localization and time-of-capture prediction, these applications increasingly demand more complex
capabilities, such as retrieving an image captured at the same location as a query image but at a
specified target time. We formalize this problem as Geo-Time Aware Image Retrieval and propose
TIGeR, a unified framework for Time, Images and Geo-location Retrieval. TIGeR supports flexible
input configurations (single-modality and multi-modality queries) and uses the same representation
to perform (i) geo-localization, (ii) time-of-capture prediction, and (iii) geo-time-aware
retrieval. By preserving the underlying location identity despite large appearance changes, TIGeR
enables retrieval based on where and when a scene was captured, rather than purely on visual
similarity. To support this task, we design a multistage data curation pipeline and propose a new
diverse dataset of 4.5M paired image-location-time triplets for training and 86k high-quality
triplets for evaluation. Extensive experiments show that TIGeR consistently outperforms strong
baselines and state-of-the-art methods by up to 16% on time-of-year, 8% time-of-day prediction, and
14% in geo-time aware retrieval recall, highlighting the benefits of unified geo-temporal modeling.

## Key concepts

- [[concepts/cross-view-geo-localization|Cross-View Geo-Localization]]
- [[concepts/geo-localization|Geo-Localization]]
- [[concepts/multimodal-image-retrieval|Multimodal Image Retrieval]]
- [[concepts/multimodal-retrieval-augmented-generation|Multimodal Retrieval-Augmented Generation]]

## Source note

- [[sources/3153 - TIGER - A Unified Framework for Time, Images and Geo-location Retrieval]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Shatwell, David G., Swetha, Sirnam, Shah, Mubarak

