---
source_original_title: "Evaluating LLMs in the Context of a Functional Programming Course: A Comprehensive Study"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "functional-programming-llms-1e3cee15"
source_nickname: "Functional Programming LLMs"
doc_type: short
full_text: sources/functional-programming-llms-1e3cee15.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2245
focusopia_cluster_tags:
  - focusopia/cluster/threshold-logic-2245
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/tree-automata-1614
  - focusopia/cluster/tree-automata-1944
  - focusopia/cluster/threshold-logic-1977
  - focusopia/cluster/threshold-logic-2220
  - focusopia/cluster/threshold-logic-2245
---

# Functional Programming LLMs

This paper evaluates how well large language models perform in a functional programming course using the low-resource language [[concepts/functional-programming|functional programming]] language OCaml. The study introduces three benchmarks and measures LLM performance with both automated checks and manual grading, making it a broad assessment of code synthesis, repair, and conceptual explanation in an educational setting.

## Core contribution

The authors built three OCaml-focused benchmarks to test nine state-of-the-art LLMs:

- **[[concepts/code-synthesis|λCodeGen]]**: natural-language homework programming problems
- **[[concepts/code-repair|λRepair]]**: programs with syntax, type, and logical errors taken from student submissions
- **[[concepts/programming-concepts|λExplain]]**: natural-language questions about theoretical programming concepts

Responses were evaluated using the OCaml compiler, an autograder, and manual grading for response quality. This combines objective correctness checks with a more human-centered assessment of usefulness.

## Main findings

- The top three LLMs performed reasonably well across all three tasks in the course setting.
- Performance was **weaker than in high-resource languages** such as Java and Python, especially for homework-style generation tasks.
- LLMs were strongest at **fixing syntax and type errors** and at answering **basic conceptual questions**.
- They were less reliable for full problem solving in the low-resource OCaml setting, showing a gap between general coding ability and language-specific mastery.

## Why it matters

The study highlights the value of [[concepts/llm-evaluation|LLM evaluation]] in realistic educational contexts rather than only on benchmark-style coding prompts. It also shows that low-resource programming languages expose different strengths and weaknesses than mainstream languages.

The authors argue that LLMs can still be useful as a **one-stop tool** across multiple languages, even if they do not yet match specialized language-specific tools in every task. This makes the work relevant to both instructors and programming language researchers.

## Implications

For educators:

- The benchmarks can help reveal where LLM-generated solutions are dependable or risky.
- They support teaching students about the limitations of AI assistance in functional programming courses.

For researchers:

- The results suggest opportunities to integrate more **domain-specific reasoning** into LLMs.
- They point toward improved tools for **code synthesis**, **repair**, and reasoning over low-resource languages.

## Cross-document themes

This document connects to broader topics in:

- [[concepts/llm-evaluation]]
- [[concepts/functional-programming]]
- [[concepts/code-repair]]
- [[concepts/code-synthesis]]
- [[concepts/low-resource-languages]]
- [[concepts/educational-ai]]

## Takeaway

The paper shows that LLMs are already useful in functional programming education, but their capabilities remain uneven—especially when moving from mainstream languages to OCaml and from surface-level fixes to deeper program synthesis.

## Related Concepts
- [[concepts/low-resource-programming-languages]]
- [[concepts/llm-evaluation-in-education]]
- [[concepts/program-repair]]
- [[concepts/llm-agents]]
- [[concepts/neural-symbolic-reasoning]]
- [[concepts/formal-scientific-discovery]]
