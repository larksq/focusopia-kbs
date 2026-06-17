---
source_original_title: "From Memorization to Creativity: LLM as a Designer of Novel Neural Architectures"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "novel-neural-architectures-64a96e99"
source_nickname: "Novel Neural Architectures"
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-05-29-1780
focusopia_cluster_tags:
  - focusopia/cluster/novel-neural-architectures-1780
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/novel-neural-architectures-1780
---

# Novel Neural Architectures

## Source Metadata
```json
{
  "topic_slug": "program-synthesis-symbolic-reasoning-and-arc-style-problem-solving",
  "topic_title": "Program synthesis, symbolic reasoning, and ARC-style problem solving",
  "report_date": "2026-05-07",
  "phase": "monitor",
  "item_index": 59,
  "title": "From Memorization to Creativity: LLM as a Designer of Novel Neural Architectures",
  "url": "http://arxiv.org/abs/2601.02997v2",
  "canonical_url": "http://arxiv.org/abs/2601.02997",
  "source_family": "ARXIV",
  "source_provider": "arxiv-api",
  "source_query": "Program synthesis, symbolic reasoning, and ARC-style problem solving",
  "source_parser_type": "arxiv-atom",
  "author": "Waleed Khalid, Dmitry Ignatov, Radu Timofte",
  "site_name": "arXiv",
  "published_at": "2026-01-06T13:20:28.000Z",
  "updated_at": "2026-04-16T12:15:11.000Z",
  "observed_at": "2026-05-07T02:24:13.126Z",
  "local_comparison": {
    "isKnownLocally": true,
    "isNewComparedToLocal": false,
    "previousPublishedAt": "2026-01-06T13:20:28.000Z",
    "previousUpdatedAt": "2026-04-16T12:15:11.000Z"
  },
  "popularity": {
    "likes": null,
    "stars": null,
    "score": 1
  }
}
```

## Excerpt
Collected for topic: Program synthesis, symbolic reasoning, and ARC-style problem solving. Focus on compositional reasoning systems such as DreamCoder, DSL growth, symbolic + LLM hybrids, and how abstractions can emerge or be learned for harder reasoning tasks. Large language models (LLMs) excel in program synthesis,…

## Metadata Text
From Memorization to Creativity: LLM as a Designer of Novel Neural Architectures Large language models (LLMs) excel in program synthesis, yet their capacity for neural architecture design -- balancing syntactic reliability, performance, and structural novelty -- remains underexplored. We present a closed-loop architecture synthesis pipeline within the NNGPT framework, in which a code-oriented LLM evolves over 22 supervised fine-tuning cycles. At each cycle, the LLM synthesizes PyTorch convolutional networks, validated via low-fidelity performance signals and filtered via a MinHash--Jaccard criterion to prevent structural redundancy before being incorporated into the LEMUR dataset. High-performing candidates with novel architectures are converted into prompt--code pairs for parameter-efficient LoRA fine-tuning. This feedback loop drives a measurable distributional shift, progressively internalizing empirical architectural priors such that valid and high-performing outputs evolve from scarce to dominant across cycles. On CIFAR-10, the valid generation rate stabilizes at 50.6% (peaking at 74.5%), mean first-epoch accuracy rises from 28.1% to 51.0%, and candidates exceeding 40% accuracy grow from 2.0% to 96.8%. Cross-dataset transfer to CIFAR-100 and SVHN confirms that improved validity, shifted accuracy distributions, and sustained novelty generalize across benchmarks of varying difficulty and visual domain. Across 22 cycles, 455 unique architectures absent from the original corpus are admitted under the novelty filter. By grounding synthesis in execution feedback and novelty filtering, we demonstrate that iterative self-supervised fine-tuning reshapes an LLM into a task-specialized architectural prior -- improving generation reliability, proxy performance, and structural diversity -- offering a reproducible, annotation-free alternative to hand-crafted search spaces. Authors: Waleed Khalid, Dmitry Ignatov, Radu Timofte. Collected for the Focusopia topic "Program synthesis, symbolic reasoning, and ARC-style problem solving". Collector provider: arxiv-api. Observed host: arxiv.org. Matched query terms: Program synthesis, symbolic reasoning, and ARC-style problem solving. Topic summary: Focus on compositional reasoning systems such as DreamCoder, DSL growth, symbolic + LLM hybrids, and how abstractions can emerge or be learned for harder reasoning tasks.

## Source Text
From Memorization to Creativity: LLM as a Designer of Novel Neural Architectures Large language models (LLMs) excel in program synthesis, yet their capacity for neural architecture design -- balancing syntactic reliability, performance, and structural novelty -- remains underexplored. We present a closed-loop architecture synthesis pipeline within the NNGPT framework, in which a code-oriented LLM evolves over 22 supervised fine-tuning cycles. At each cycle, the LLM synthesizes PyTorch convolutional networks, validated via low-fidelity performance signals and filtered via a MinHash--Jaccard criterion to prevent structural redundancy before being incorporated into the LEMUR dataset. High-performing candidates with novel architectures are converted into prompt--code pairs for parameter-efficient LoRA fine-tuning. This feedback loop drives a measurable distributional shift, progressively internalizing empirical architectural priors such that valid and high-performing outputs evolve from scarce to dominant across cycles. On CIFAR-10, the valid generation rate stabilizes at 50.6% (peaking at 74.5%), mean first-epoch accuracy rises from 28.1% to 51.0%, and candidates exceeding 40% accuracy grow from 2.0% to 96.8%. Cross-dataset transfer to CIFAR-100 and SVHN confirms that improved validity, shifted accuracy distributions, and sustained novelty generalize across benchmarks of varying difficulty and visual domain. Across 22 cycles, 455 unique architectures absent from the original corpus are admitted under the novelty filter. By grounding synthesis in execution feedback and novelty filtering, we demonstrate that iterative self-supervised fine-tuning reshapes an LLM into a task-specialized architectural prior -- improving generation reliability, proxy performance, and structural diversity -- offering a reproducible, annotation-free alternative to hand-crafted search spaces. Authors: Waleed Khalid, Dmitry Ignatov, Radu Timofte. Collected for the Focusopia topic "Program synthesis, symbolic reasoning, and ARC-style problem solving". Collector provider: arxiv-api. Observed host: arxiv.org. Matched query terms: Program synthesis, symbolic reasoning, and ARC-style problem solving. Topic summary: Focus on compositional reasoning systems such as DreamCoder, DSL growth, symbolic + LLM hybrids, and how abstractions can emerge or be learned for harder reasoning tasks.
