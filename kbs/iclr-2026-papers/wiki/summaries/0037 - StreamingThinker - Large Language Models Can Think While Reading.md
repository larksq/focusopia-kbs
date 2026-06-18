---
doc_type: short
full_text: sources/0037 - StreamingThinker - Large Language Models Can Think While Reading.md
---

# StreamingThinker: Large Language Models Can Think While Reading

## Source
- **Paper title:** StreamingThinker: Large Language Models Can Think While Reading
- **OpenReview:** https://openreview.net/forum?id=10Iiew095e
- **PDF:** https://openreview.net/pdf/35e34cbd0b6604edc449bbbcd1e7c7d7d11d7f8d.pdf
- **Venue:** ICLR 2026 Poster
- **Authors:** Junlong Tong, Yingqi Fan, Anhao Zhao, Yunpu Ma, Xiaoyu Shen
- **Code:** https://github.com/EIT-NLP/StreamingLLM/tree/main/StreamingThinker

## Summary
StreamingThinker proposes a **streaming thinking** paradigm for [[concepts/llm-reasoning|LLM reasoning]] in which a model can generate chain-of-thought-style reasoning incrementally as it reads the input, rather than waiting for the full context before starting to think. The goal is to better align reasoning with real-time or dynamic inputs while reducing latency.

## Core Idea
The paper argues that the standard reasoning setup for large language models delays thinking until after the full input has been processed. This can increase waiting time and reduce attention to early information, especially in streaming or long-context scenarios. StreamingThinker addresses this by making reasoning unfold in input order and then adaptively deepen once reading is complete.

## Method
StreamingThinker combines three main components:

1. **Streaming CoT generation**  
   The model produces reasoning in small units while the input is still arriving.

2. **Streaming-constraint training**  
   Training enforces order-preserving reasoning so that the model respects the temporal order of incoming information. The paper uses streaming attention masks and position encoding to maintain this alignment.

3. **Streaming parallel inference**  
   The system uses parallel KV caches to separate input encoding from reasoning generation, enabling more concurrent execution and reducing bottlenecks.

## Findings
Experiments on the Qwen3 family across math reasoning, logical reasoning, and context-based QA show that StreamingThinker:
- preserves performance comparable to batch-style thinking,
- reduces token waiting before reasoning begins by about **80%**, and
- lowers time-level latency for final answers by more than **60%**.

These results suggest that streaming reasoning can retain quality while significantly improving responsiveness.

## Why It Matters
This work contributes to [[concepts/streaming-reasoning|streaming reasoning]] for [[concepts/large-language-models|large language models]], especially in settings where latency and incremental understanding matter. It is relevant to applications such as interactive assistants, live document QA, and real-time decision support.

## Notable Concepts
- [[concepts/chain-of-thought|Chain-of-thought reasoning]]
- [[concepts/streaming-reasoning|Streaming reasoning]]
- [[concepts/latency-reduction|Latency reduction]]
- [[concepts/kv-cache|KV cache]]
- [[concepts/attention-mask|Attention masking]]
- [[concepts/position-encoding|Position encoding]]

## Takeaway
StreamingThinker shows that LLMs do not need to wait for the full prompt to begin reasoning; with the right training and inference design, they can think while reading and still maintain strong answer quality.

## Related Concepts
- [[concepts/streaming-reasoning]]
- [[concepts/adaptive-compute]]
- [[concepts/accuracy-cost-tradeoffs]]
- [[concepts/non-autoregressive-learning]]
- [[concepts/scan-oriented-reasoning]]
- [[concepts/long-context-retrieval]]
