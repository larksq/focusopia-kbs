---
doc_type: source
venue: CVPR 2026
paper_index: 516
---

# 0516. AE2VID: Event-based Video Reconstruction via Aperture Modulation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Bai_AE2VID_Event-based_Video_Reconstruction_via_Aperture_Modulation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Bai_AE2VID_Event-based_Video_Reconstruction_via_Aperture_Modulation_CVPR_2026_paper.pdf
- Authors: Bai, Chenxu, Li, Boyu, Duan, Peiqi, Zhou, Xinyu, Lou, Hanyue, Shi, Boxin
- Local PDF: not downloaded

## Linked summary

- [[summaries/0516 - AE2VID - Event-based Video Reconstruction via Aperture Modulation]]

## Concepts

- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/event-based-vision|Event-Based Vision]]
- [[concepts/structure-from-motion|Structure from Motion]]

## Abstract

Event-based video reconstruction seeks to recover high-speed, high-dynamic-range videos from event
streams. While existing approaches rely exclusively on motion-triggered events, these events are
inherently sparse and primarily capture dynamic regions. Therefore, they often suffer from error
accumulation and degraded quality in regions with few events. In this work, we introduce
aperture-modulation-triggered events as a complementary mechanism to enrich the captured scene
information. Specifically, we periodically modulate the aperture to actively generate dense event
signals, thereby encoding intensity cues even in static or low-motion regions. Building upon this
idea, we design an AE2VID framework that jointly leverages aperture-modulation-triggered and
motion-triggered events to enhance the fidelity of predictions. The proposed framework consists of
two subnetworks for the dedicated processing of both event types. We further collect a real dataset
and validate the effectiveness of our method. Extensive experiments show our superiority over
state-of-the-art methods. Code and data will be available at https://github.com/a1henu/AE2VID/.

