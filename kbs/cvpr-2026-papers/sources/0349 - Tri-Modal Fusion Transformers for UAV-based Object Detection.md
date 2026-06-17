---
doc_type: source
venue: CVPR 2026
paper_index: 349
---

# 0349. Tri-Modal Fusion Transformers for UAV-based Object Detection

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Iaboni_Tri-Modal_Fusion_Transformers_for_UAV-based_Object_Detection_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Iaboni_Tri-Modal_Fusion_Transformers_for_UAV-based_Object_Detection_CVPR_2026_paper.pdf
- Authors: Iaboni, Craig, Abichandani, Pramod
- Local PDF: not downloaded

## Linked summary

- [[summaries/0349 - Tri-Modal Fusion Transformers for UAV-based Object Detection]]

## Concepts

- [[concepts/event-cameras|Event Cameras]]
- [[concepts/event-based-vision|Event-Based Vision]]
- [[concepts/object-detection|Object Detection]]
- [[concepts/uav-perception|UAV Perception]]

## Abstract

Reliable UAV object detection requires robustness to illumination changes, motion blur, and scene
dynamics that suppress RGB cues. Thermal long-wave infrared (LWIR) sensing preserves contrast in low
light, and event cameras retain microsecond-level temporal edges, but integrating all three
modalities in a unified detector has not been systematically studied. We present a tri-modal
framework that processes RGB, thermal, and event data with a dual-stream hierarchical vision
transformer. At selected encoder depths, a Modality-Aware Gated Exchange (MAGE) applies inter-sensor
channel and spatial gating, and a Bidirectional Token Exchange (BiTE) module performs bidirectional
token-level attention with depthwise-pointwise refinement, producing resolution-preserving fused
maps for a standard feature pyramid and two-stage detector. We introduce a 10,489-frame UAV dataset
with synchronized and pre-aligned RGB-thermal-event streams and 24,223 annotated vehicles across day
and night flights. Through 61 controlled ablations, we evaluate fusion placement, mechanism
(baseline MAGE+BiTE, CSSA, GAFF), modality subsets, and backbone capacity. Tri-modal fusion improves
over all dual-modal baselines, with fusion depth having a significant effect and a lightweight CSSA
variant recovering most of the benefit at minimal cost. This work provides the first systematic
benchmark and modular backbone for tri-modal UAV-based object detection.

