---
sources: [summaries/0027 - From Text to Talk - Audio-Language Model Needs Non-Autoregressive Joint Training.md, summaries/0025 - Towards Text-Mask Consistency in Medical Image Segmentation.md]
brief: A dual-path fusion module where each modality guides its own attention flow.
---

# Bidirectional Complementary Attention

**Related source:** [[summaries/0025 - Towards Text-Mask Consistency in Medical Image Segmentation]]

## Definition
Bidirectional Complementary Attention is a multimodal fusion design in which **each modality dominates attention along its own path**, rather than relying on a single vision-led cross-attention stream. The goal is to improve **deep interaction**, **structural consistency**, and **text-mask alignment** in tasks where textual descriptions must guide spatial predictions.

## Why it matters
In medical image segmentation with text guidance, a common weakness is that the fusion layer is too heavily **vision-driven**. When attention flows only one way, textual semantics may be injected weakly or inconsistently into the spatial feature map. This can produce masks that do not match the clinical description, especially when prompts mention **multiple sites** or **multiple lesions**.

Bidirectional Complementary Attention addresses this by giving both modalities an active role in the fusion process:

- the **visual stream** remains responsible for spatial structure,
- the **text stream** contributes semantic constraints,
- and each path is allowed to dominate its own attention computation before the two are combined.

## Core idea
The “bidirectional” part means information is exchanged in both directions.
The “complementary” part means the two modalities are not forced to do the same job; instead, they contribute different strengths:

- **vision** supplies local spatial detail and region boundaries,
- **language** supplies category, attribute, and instance-level meaning.

This design aims to preserve the strengths of each modality while reducing the mismatch that can happen when one modality overwhelms the other.

## In the source paper
In [[summaries/0025 - Towards Text-Mask Consistency in Medical Image Segmentation]], Bidirectional Complementary Attention appears in the **fusion stage** of the proposed **C2Seg** framework. It is paired with:

- [[concepts/contrastive-learning]] in the pretraining stage,
- [[concepts/cross-modal-alignment]] objectives,
- and [[concepts/kolmogorov-arnold-networks]]-based attention gating.

The paper presents this module as a remedy for the limitation of predominantly **one-way cross-attention**, which can struggle to inject textual semantics into visual space in a structurally coherent way.

## Practical interpretation
A useful way to understand this module is as a fusion block that:

1. computes modality-specific attention pathways,
2. preserves modality-specific dominance where appropriate,
3. exchanges complementary information between text and image features,
4. and outputs a representation that is more consistent with both the prompt and the image.

## Related concepts
- [[concepts/cross-attention]]
- [[concepts/multimodal-fusion]]
- [[concepts/vision-language-models]]
- [[concepts/medical-image-segmentation]]
- [[concepts/text-mask-consistency]]
- [[concepts/attention-mechanisms]]

## Takeaway
Bidirectional Complementary Attention is a fusion strategy for multimodal segmentation that improves consistency by letting **both text and vision guide attention in their own ways** instead of relying on a single vision-dominant pathway.

See also: [[summaries/0027 - From Text to Talk - Audio-Language Model Needs Non-Autoregressive Joint Training]]