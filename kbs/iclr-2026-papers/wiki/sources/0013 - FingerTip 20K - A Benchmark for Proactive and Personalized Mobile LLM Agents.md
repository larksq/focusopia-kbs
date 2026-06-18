# FingerTip 20K: A Benchmark for Proactive and Personalized Mobile LLM Agents

This source note is one accepted ICLR 2026 OpenReview paper. Preserve the paper title and source links in generated notes.

## Source

- Paper title: FingerTip 20K: A Benchmark for Proactive and Personalized Mobile LLM Agents
- OpenReview: https://openreview.net/forum?id=n3iFV0gLMc
- PDF URL: https://openreview.net/pdf/cbf208b8878278df6d9e76dd729e08e9ed162f46.pdf
- Local PDF: var/topic-research/source-libs/iclr-2026-papers/pdfs/0013__n3iFV0gLMc__fingertip-20k-a-benchmark-for-proactive-and-personalized-mobile-llm-agents.pdf
- Local PDF status: existing (35634717 bytes)
- Venue: ICLR 2026 Poster
- Primary area: datasets and benchmarks
- Authors: Qinglong Yang, Haoming Li, Haotian Zhao, Xiaokai Yan, Jingtao Ding, Fengli Xu, Yong Li
- Keywords: Mobile Agent, LLM Agent, GUI, Proactive Agent, Personalization

## TLDR
No TLDR provided.

## Abstract
Mobile GUI agents are becoming critical tools to improve user experience on smart devices, with multimodal large language models (MLLMs) emerging as the dominant paradigms in this domain. Current agents, however, rely on explicit human instructions, overlooking the potential to leverage the contextual information (like location, time, user profile) and historical data for proactive task suggestions. Besides, previous works focus on optimizing the success rate during task execution, but pay less attention to the personalized execution trajectory, thereby neglecting potentially vast differences in user preferences. To address these challenges, we introduce the FingerTip 20K benchmark. We collected 20K unique human demonstrations of multi-step Android device interactions across a variety of everyday apps. These demonstrations are not isolated but are continuously acquired from the users' long-term usage in their real lives, and encompass essential user-related contextual information. The benchmark contains two new tracks: proactive task suggestions by analyzing environment observation and users' previous intents, and personalized task execution by catering to users' action preferences. Our experiments reveal that the tracks we propose pose significant challenges for leveraging user-related information in GUI tasks. We also performed a human study to show that there exists a huge gap between existing agents and humans. The model fine-tuned with the data we collected effectively utilized user information and achieved good results, highlighting the potential of our approach in building more user-oriented mobile LLM agents. Our code is open-source at \url{https://github.com/tsinghua-fib-lab/FingerTip-20K} for reproducibility.
