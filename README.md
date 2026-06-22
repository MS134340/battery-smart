# Confidence-Aware Multilingual Voicebot for Driver Support

AI-powered multilingual voice assistant designed to provide safe, hands-free driver support through speech recognition, confidence-aware response generation, and natural voice feedback.

## Problem Statement

Drivers often need navigation assistance, emergency information, or general support while keeping their hands on the wheel and eyes on the road.

Traditional assistants may:
- Misinterpret speech
- Produce unreliable responses
- Fail under multilingual conditions

This project introduces confidence-aware response validation to improve safety and reliability.

## Features

- Real-time Speech-to-Text
- Multilingual Language Understanding
- Confidence-Aware Response Selection
- Low-confidence fallback mechanism
- Text-to-Speech Response Generation
- Hands-free Driver Assistance
- Context-aware Conversation Flow
- Safety-focused Interaction Design

## System Architecture

Speech Input
     │
     ▼
Speech Recognition
     │
     ▼
Language Detection
     │
     ▼
Intent Processing
     │
     ▼
Confidence Estimator
 ┌───────────────┐
 │ Confidence > T│
 └───────────────┘
      │
      ▼
 Response Engine
      │
      ▼
 Text-to-Speech
      │
      ▼
 Voice Output

## Tech Stack

| Component | Technology |
|------------|------------|
| Frontend | Streamlit |
| NLP | Transformers |
| ASR | Whisper |
| TTS | gTTS / Coqui TTS |
| Backend | Python |
| ML Framework | PyTorch |
| Deployment | Docker |

## Novel Contribution

Unlike conventional voice assistants, this system evaluates prediction confidence before generating responses.

Benefits:
- Reduces incorrect responses
- Improves multilingual robustness
- Enhances safety for drivers
- Enables fallback strategies when uncertainty is high

## Workflow

1. User speaks query
2. Speech converted to text
3. Language detected
4. Intent identified
5. Confidence score calculated
6. Response generated or fallback triggered
7. Speech output delivered

## Key Achievements

- Built multilingual conversational AI assistant
- Implemented confidence-aware response validation
- Developed speech-to-text and text-to-speech pipeline
- Improved response reliability through uncertainty estimation
- Designed driver-focused hands-free interaction system
