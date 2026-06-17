---
doc_type: source
venue: CVPR 2026
paper_index: 1565
---

# 1565. ViBES: A Conversational Agent with Behaviorally-Intelligent 3D Virtual Body

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_ViBES_A_Conversational_Agent_with_Behaviorally-Intelligent_3D_Virtual_Body_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_ViBES_A_Conversational_Agent_with_Behaviorally-Intelligent_3D_Virtual_Body_CVPR_2026_paper.pdf
- Authors: Zhang, Juze, Chen, Changan, Chen, Xin, Yu, Heng, Xiang, Tiange, Khan, Ali Sartaz, Lakshmikanth, Shrinidhi K., Adeli, Ehsan
- Local PDF: not downloaded

## Linked summary

- [[summaries/1565 - ViBES - A Conversational Agent with Behaviorally-Intelligent 3D Virtual Body]]

## Concepts

- [[concepts/embodied-navigation|Embodied Navigation]]
- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/human-motion-synthesis|Human Motion Synthesis]]
- [[concepts/multi-agent-reasoning|Multi-Agent Reasoning]]

## Abstract

Human communication is inherently multimodal and social: words, prosody, and body language jointly
carry intent. Yet most prior systems model human behavior as a translation task--co-speech gesture
or text-to-motion that maps a fixed utterance to motion clips--without requiring agentic
decision-making about when to move, what to do, or how to adapt across multi-turn dialogue. This
leads to brittle timing, weak social grounding, and fragmented stacks where speech, text, and motion
are trained or inferred in isolation. We introduce ViBES (Voice in Behavioral Expression and
Synchrony), a conversational 3D agent that jointly plans language and movement and executes
dialogue-conditioned body actions. Concretely, ViBES is a speech-language-behavior (SLB) model with
a mixture-of-modality-experts (MoME) backbone: modality-partitioned transformer experts for speech,
facial expression, and body motion. The model processes interleaved multimodal token streams with
hard routing by modality (parameters are split per expert), while sharing information through
cross-expert attention. By leveraging strong pretrained speech-language models, the agent supports
mixed-initiative interaction: users can speak, type, or issue body-action directives
mid-conversation, and the system exposes controllable behavior hooks for streaming responses. We
further benchmark on multi-turn conversation with automatic metrics of dialogue-motion alignment and
behavior quality, and observe consistent gains over strong co-speech and text-to-motion baselines.
ViBES goes beyond "speech-conditioned motion generation" toward agentic virtual bodies where
language, prosody, and movement are jointly generated, enabling controllable, socially competent 3D
interaction.

