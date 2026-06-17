---
doc_type: short
full_text: sources/3695 - EventDrive - Event Cameras for Vision-Language Driving Intelligence.md
---

# 3695. EventDrive: Event Cameras for Vision-Language Driving Intelligence

**Source type:** CVPR 2026 accepted paper
**Paper title:** EventDrive: Event Cameras for Vision-Language Driving Intelligence
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lu_EventDrive_Event_Cameras_for_Vision-Language_Driving_Intelligence_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lu_EventDrive_Event_Cameras_for_Vision-Language_Driving_Intelligence_CVPR_2026_paper.pdf

## Abstract-backed summary

Event cameras sense the world through asynchronous brightness changes with microsecond latency and
high dynamic range, offering motion fidelity far beyond frame-based sensors and capturing temporal
structure that conventional exposures often miss. These properties make events a powerful complement
to RGB in autonomous driving, especially under blur, glare, and rapid motion, where frame-based
perception can become unreliable. However, existing event-aware vision-language models remain
limited to generic perception and do not reveal how event sensing contributes to reasoning and
decision-making across the full driving loop. We present EventDrive, a large-scale benchmark and
model suite that unifies event streams, RGB frames, and language supervision across four core
dimensions: Perception, Understanding, Prediction, and Planning, covering captions, structured QA,
grounding, motion-state recognition, trajectory forecasting, and planning tasks. Building on this
foundation, EventDrive-VLM introduces a multi-horizon event pyramid and a modality-routing
mixture-of-experts to adaptively encode and fuse asynchronous and frame-based information for
downstream reasoning. Comprehensive evaluation across diverse tasks shows that event streams provide
substantial gains in temporal precision, motion awareness, and robustness, bringing event sensing
into the center of driving intelligence.

## Key concepts

- [[concepts/event-cameras|Event Cameras]]
- [[concepts/event-based-vision|Event-Based Vision]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3695 - EventDrive - Event Cameras for Vision-Language Driving Intelligence]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lu, Dongyue, Li, Rong, Liang, Ao, Kong, Lingdong, Yin, Wei, Ng, Lai Xing, Cottereau, Benoit R., Chane, Camille Simon, Ooi, Wei Tsang

