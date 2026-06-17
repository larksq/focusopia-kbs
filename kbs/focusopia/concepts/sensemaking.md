---
sources: [summaries/teacher-ai-sensemaking-e5baa3f4.md]
brief: Building shared understanding to make grounded judgments under uncertainty.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-1984
focusopia_cluster_tags:
  - focusopia/cluster/sensemaking-1984
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/sensemaking-1624
  - focusopia/cluster/sensemaking-1984
---

# Sensemaking

Sensemaking is the process of interpreting information, comparing perspectives, and building enough shared understanding to make a grounded judgment or decision. It matters most when people must evaluate complex, uncertain, or rapidly changing tools, practices, or interventions.

Sensemaking is not just passive interpretation. It is often an active, collaborative process of discussion, reflection, artifact review, and criteria formation. It can also happen in ongoing relationships with systems that prompt, mirror, or scaffold reflection.

## What sensemaking does

Sensemaking helps people:

- notice what matters in a situation
- organize observations into meaningful criteria
- compare tradeoffs and tensions
- arrive at more defensible decisions
- deepen understanding while evaluating an object or system
- negotiate meaning with another person, team, or agent
- translate messy evidence into actionable judgment

In practice, sensemaking is a bridge between raw experience and grounded action. It is especially important when there are no stable benchmarks, when evidence is incomplete, or when the object under evaluation is itself changing.

## Why it matters

Sensemaking matters when users are expected to evaluate tools without clear rules or fixed reference points. In those cases, people need time, structure, and social support to move from impressions to reasoned evaluation.

This makes sensemaking central to [[concepts/deliberative-agency]], [[human-in-the-loop-design]], and [[concepts/behavior-change-systems]], where the goal is not only action but informed, accountable action.

It is also central to systems that improve themselves through feedback. In those settings, the system is not merely being used; it is being interpreted, diagnosed, and revised. That is why sensemaking connects naturally to [[proactive-agents]], [[coaching-systems]], and [[automated-prompt-optimization]].

## Sensemaking in the source documents

### Deliberative evaluation of AI tools

The document [[summaries/teacher-ai-sensemaking-e5baa3f4]] describes a summit where 61 U.S. K-12 mathematics educators created personal rubrics for evaluating AI classroom tools. The authors frame this as **deliberative sensemaking**: a process that combines technical, pedagogical, and judgment-building work.

Key observations from that document include:

- teachers generated 200+ criteria for evaluating AI tools
- their criteria clustered around practical, equitable, flexible, and rigorous concerns
- they surfaced important tensions such as personalization vs. fairness and adaptability vs. efficiency
- the process worked because it provided:
  - time and space for deliberation
  - artifact-centered discussion
  - collaborative reflection
  - knowledge-building
  - psychological safety

This document shows that sensemaking can be designed as an intervention. Rather than simply helping people express opinions, it helps them form shared standards for judgment.

### Sensemaking with a proactive coaching agent

The document [[summaries/productizing-coaching-behavior-change-systems__0007__having-lunch-now-understanding-how-users-engage-with-a-proactive-agent-for-daily]] extends sensemaking into a different setting: a proactive agent supporting daily planning and self-reflection.

That study found that users did not simply follow suggestions. They accepted, negotiated, or resisted the agent’s interventions, and over time some participants developed a shared mental model with the system. In this sense, the agent became part of an ongoing meaning-making process rather than just a task assistant.

Important findings from that document include:

- proactive agents can support self-reflection when they help users interpret their day and progress
- users often treat agent suggestions as something to discuss, adapt, or reject
- shared understanding between user and agent can emerge over time
- poor interaction design can damage sensemaking by being too rigid, interruptive, or overstated

The problematic behaviors identified in the study — **rigidity**, **premature turn-taking**, and **overpromising** — show that weak interaction design can interrupt sensemaking, reduce trust, and make the coaching relationship feel less credible.

This makes the paper relevant to [[proactive-agents]], [[coaching-systems]], and [[concepts/self-reflection]] because it shows that systems meant to support behavior change must also support interpretation, pacing, and user agency.

### Reflective optimization through automated debugging

The document [[summaries/productizing-coaching-behavior-change-systems__0008__road-reflective-optimization-via-automated-debugging-for-zero-shot-agent-alignme]] shows sensemaking at the system-improvement level. ROAD treats optimization as a debugging investigation rather than a search over labeled examples. Instead of depending on a gold-standard dataset, it uses a multi-agent loop to interpret failure logs, identify recurring patterns, and convert them into structured guidance.

Its architecture includes:

- an **Analyzer** for root-cause analysis
- an **Optimizer** for pattern aggregation
- a **Coach** for strategy integration

The resulting output is a set of **Decision Tree Protocols**, which transform unstructured failures into reusable decisions for future behavior.

Why this matters for sensemaking:

- the system must first interpret messy evidence before it can improve itself
- different agents play different meaning-making roles
- the goal is not just to fix errors, but to build a shared account of what the errors mean
- failure logs become a source of grounded judgment rather than noise

ROAD reported sample-efficient gains, including an improvement in success rate from 73.6% to 79.2% in three iterations, along with improved search accuracy and better performance on complex reasoning tasks. These results suggest that sensemaking can be operationalized as a repeatable engineering loop: observe, diagnose, generalize, and patch.

This is closely related to [[human-in-the-loop-design]] and [[automated-prompt-optimization]], but it also broadens the concept of sensemaking beyond human evaluation. Here, the system itself is structured to make sense of its own failures.

## Core characteristics

Effective sensemaking usually involves:

- **Interpretation under uncertainty** — making judgments when evidence is incomplete
- **Shared discussion** — refining understanding through diverse viewpoints
- **Artifact use** — using rubrics, prototypes, notes, examples, logs, or prompts to ground discussion
- **Criteria formation** — turning vague concerns into explicit standards
- **Iterative learning** — understanding deepens as people or systems evaluate
- **Negotiation with systems** — users may adapt, resist, or reinterpret system suggestions
- **Failure analysis** — using breakdowns as evidence for improved judgment

## Relation to proactive and coaching systems

Sensemaking is especially important in [[proactive-agents]] and [[coaching-systems]] because these systems do more than respond. They shape what users notice, how they interpret their own behavior, and what actions seem reasonable next.

When done well, proactive systems can:

- help users name patterns they might miss
- scaffold reflection at the right moment
- support decision-making without taking over
- build a stable shared model of goals and progress
- help users evaluate both action and meaning

When done poorly, they can:

- interrupt reflection
- create false confidence
- impose rigid interpretations
- weaken trust through mismatched expectations
- prevent the user from developing their own grounded judgment

ROAD adds another layer to this relationship: coaching systems can also be designed to interpret their own performance. In that sense, sensemaking supports not only the user’s growth, but also the system’s continued alignment and improvement.

## Related concepts

- [[concepts/deliberative-agency]]
- [[concepts/technological-pedagogical-content-knowledge]]
- [[human-in-the-loop-design]]
- [[rubric-design]]
- [[concepts/behavior-change-systems]]
- [[proactive-agents]]
- [[coaching-systems]]
- [[concepts/self-reflection]]
- [[automated-prompt-optimization]]
- [[multi-agent-debugging]]
- [[sample-efficient-optimization]]
- [[summaries/teacher-ai-sensemaking-e5baa3f4]]
- [[summaries/productizing-coaching-behavior-change-systems__0007__having-lunch-now-understanding-how-users-engage-with-a-proactive-agent-for-daily]]
- [[summaries/productizing-coaching-behavior-change-systems__0008__road-reflective-optimization-via-automated-debugging-for-zero-shot-agent-alignme]]

See also: [[summaries/productizing-coaching-behavior-change-systems__0009__ethically-aware-participatory-design-of-a-productivity-social-robot-for-college-]]

See also: [[summaries/productizing-coaching-behavior-change-systems__0010__pscon-product-search-through-conversations]]

See also: [[summaries/productizing-coaching-behavior-change-systems__0011__a-qualitative-study-of-user-perception-of-m365-ai-copilot]]

See also: [[summaries/productizing-coaching-behavior-change-systems__0013__mg-shopdial-a-multi-goal-conversational-dataset-for-e-commerce]]

See also: [[summaries/productizing-coaching-behavior-change-systems__0014__making-internal-software-startups-work-how-to-innovate-like-a-venture-builder]]

See also: [[summaries/productizing-coaching-behavior-change-systems__0021__inequalities-preferences-and-rankings-in-us-sports-coach-hiring-networks]]