---
doc_type: short
full_text: sources/1006 - PPGuide - Steering Diffusion Policies with Performance Predictive Guidance.md
---

# 1006. PPGuide: Steering Diffusion Policies with Performance Predictive Guidance

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** PPGuide: Steering Diffusion Policies with Performance Predictive Guidance
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.10980v1
- PDF: https://arxiv.org/pdf/2603.10980v1

## Abstract-backed summary

Diffusion policies have shown to be very efficient at learning complex, multi-modal behaviors for
robotic manipulation. However, errors in generated action sequences can compound over time which can
potentially lead to failure. Some approaches mitigate this by augmenting datasets with expert
demonstrations or learning predictive world models which might be computationally expensive. We
introduce Performance Predictive Guidance (PPGuide), a lightweight, classifier-based framework that
steers a pre-trained diffusion policy away from failure modes at inference time. PPGuide makes use
of a novel self-supervised process: it uses attention-based multiple instance learning to
automatically estimate which observation-action chunks from the policy's rollouts are relevant to
success or failure. We then train a performance predictor on this self-labeled data. During
inference, this predictor provides a real-time gradient to guide the policy toward more robust
actions. We validated our proposed PPGuide across a diverse set of tasks from the Robomimic and
MimicGen benchmarks, demonstrating consistent improvements in performance.

## Key concepts

- [[concepts/agnostic-manipulation-policies|Agnostic Manipulation Policies]]
- [[concepts/diffusion-policy|Diffusion Policy]]
- [[concepts/have-shown|Have Shown]]
- [[concepts/manipulation-policies|Manipulation Policies]]

## Source note

- [[sources/1006 - PPGuide - Steering Diffusion Policies with Performance Predictive Guidance]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Zixing Wang, Devesh K. Jha, Ahmed H. Qureshi, Diego Romeres

