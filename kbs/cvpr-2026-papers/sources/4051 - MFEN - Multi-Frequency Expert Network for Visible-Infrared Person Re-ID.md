---
doc_type: source
venue: CVPR 2026
paper_index: 4051
---

# 4051. MFEN: Multi-Frequency Expert Network for Visible-Infrared Person Re-ID

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_MFEN_Multi-Frequency_Expert_Network_for_Visible-Infrared_Person_Re-ID_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_MFEN_Multi-Frequency_Expert_Network_for_Visible-Infrared_Person_Re-ID_CVPR_2026_paper.pdf
- Authors: Li, Xulin, Lu, Yan, Liu, Bin, Yang, Qinhong, Chu, Qi, Gong, Tao, Yu, Nenghai
- Local PDF: not downloaded

## Linked summary

- [[summaries/4051 - MFEN - Multi-Frequency Expert Network for Visible-Infrared Person Re-ID]]

## Concepts

- [[concepts/person-re-identification|Person Re-Identification]]
- [[concepts/thermal-imaging|Thermal Imaging]]

## Abstract

Visible-infrared person re-identification (VI-ReID) is challenging due to the large modality
discrepancy between visible and infrared images. We contend that this discrepancy is largely related
to differing lighting conditions, including differences in light wavelength and light source type.
Recently, frequency-based VI-ReID approaches have achieved notable success because frequency
information can better extract identity-relevant contours and details while excluding irrelevant
lighting and color. However, existing methods either do not distinguish different frequency bands or
focus on only one band, which is insufficient under diverse lighting conditions. To perform
comprehensive frequency-domain learning, we propose a Multi-Frequency Expert Network (MFEN) that
enables multi-frequency modulation and adaptively combines different bands through a
mixture-of-experts design. We further introduce Random Frequency Augmentation (RFA) and Frequency
Auxiliary Optimization (FAO) to better train MFEN. The three modules are complementary and jointly
capture critical frequency-domain details for robust representation learning. Extensive experiments
on three VI-ReID datasets demonstrate the effectiveness of our approach.

