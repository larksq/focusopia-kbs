---
doc_type: source
venue: CVPR 2026
paper_index: 1572
---

# 1572. Thermal-Det: Language-Guided Cross-Modal Distillation for Open-Vocabulary Thermal Object Detection

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ranasinghe_Thermal-Det_Language-Guided_Cross-Modal_Distillation_for_Open-Vocabulary_Thermal_Object_Detection_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ranasinghe_Thermal-Det_Language-Guided_Cross-Modal_Distillation_for_Open-Vocabulary_Thermal_Object_Detection_CVPR_2026_paper.pdf
- Authors: Ranasinghe, Yasiru, Schenck, Elim, Yellin, Florence, Hu, Shuowen, Funk, Christopher, Patel, Vishal M.
- Local PDF: not downloaded

## Linked summary

- [[summaries/1572 - Thermal-Det - Language-Guided Cross-Modal Distillation for Open-Vocabulary Thermal Object Detection]]

## Concepts

- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/object-detection|Object Detection]]
- [[concepts/open-vocabulary-perception|Open-Vocabulary Perception]]
- [[concepts/open-vocabulary-segmentation|Open-Vocabulary Segmentation]]

## Abstract

Existing open-vocabulary detectors focus on RGB images and fail to generalize to thermal imagery,
where low texture and emissivity variations challenge RGB-based semantics. We present Thermal-Det,
the first large language model (LLM) supervised open-vocabulary detector tailored for thermal
images. To enable large-scale training, we construct a synthetic dataset by converting
GroundingCap-1M into the thermal domain and filtering captions to remove RGB-specific terms,
yielding over one million thermally aligned samples with bounding boxes, grounding texts, and
detailed captions. Thermal-Det jointly optimizes detection, captioning, and cross-modal distillation
objectives. A frozen RGB teacher provides geometric and semantic pseudo-supervision for paired but
unlabeled RGB-thermal data, transferring open-vocabulary knowledge without manual annotation. The
model further employs a Thermal-Text Alignment Head for text calibration and a Modality-Fused
Cross-Attention module for dual-modality reasoning. Unlike prior domain-adaptation methods, the
detector is fully fine-tuned to internalize thermal contrast patterns while preserving language
alignment. Experiments on public benchmarks show consistent 2-4% AP gains over existing
open-vocabulary detectors, establishing a strong foundation for scalable, language-driven thermal
perception.

