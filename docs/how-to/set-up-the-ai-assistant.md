---
title: Set up the AI assistant
summary: Choose an AI provider and model and enter your API key, so you can use the AI assistant.
section: how-to
order: 90
group: assistant
keywords: ai, assistant, openai, anthropic, openrouter, api key, model, provider, settings
---

The AI assistant uses your own account with an AI provider. You need an API key from that provider.

## Steps

1. Open **Settings** (the gear button at the bottom left) and choose **AI Assistant**.
2. In **AI Provider**, choose **OpenAI**, **Anthropic** or **OpenRouter**. OpenRouter gives access to OpenAI and Anthropic models with one key.
3. In **API Key**, paste your key from that provider.
4. Click outside the field. Smart IDE checks the key and shows **API key verified.** when it works.
5. In **Model**, choose the model to use.

Your settings are saved as you go: **Changes are saved automatically**.

## Require a data source

**Require a data source before chat** is off at first: you can chat right away. Turn it on to make the assistant use the data you upload for a connection (commands, tables and APIs) and to wait until that data is ready. See [Upload data for the AI assistant](upload-assistant-data.md).

## Where your settings are kept

Your API key is encrypted and kept in this browser, for you only. It is removed after 30 days without use, or when you choose **Clear Settings**. It is sent to your AI provider with each question, through Smart IDE's online service, and never stored there.

Your provider, model and **Require a data source before chat** are saved to your account, so they are the same in every browser you sign in to. In another browser, enter your API key again. The desktop app keeps them on your computer.

## Start again

1. Choose **Clear Settings** at the bottom of **AI Assistant**.
2. Choose **Clear settings** to confirm. Your key is deleted from this browser. Your provider and model stay saved to your account, so they are chosen for you when you enter a key again.

## If something goes wrong

| Message | What to do |
|---------|------------|
| **That API key was rejected. Please double-check it.** | Copy the key again from your provider, with nothing before or after it. |
| **This API key was rejected by the provider. Enter a new key.** | The provider refuses your saved key. Paste a new one. |
| **API key looks too short. Please double-check it.** | You may have pasted only part of it. |
| **Rate limited by the provider. Please try again in a moment.** | Wait a little and try again. |
| **Could not validate the API key right now. Please try again.** or **Could not validate the API key. Please try again.** | Try again later. |
| **Your saved AI settings were saved with a different key and cannot be read.** | They are kept. If they do not come back, choose **Clear Settings** and set the assistant up again. |
| A message that your saved model is not offered, and which one is selected instead | Pick the model you want in **Model**. |
