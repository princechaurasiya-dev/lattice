import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const providers = [
  {
    slug: "openai",
    name: "OpenAI",
    baseUrl: "https://api.openai.com/v1",
    description: "OpenAI models including GPT and reasoning models.",
  },
  {
    slug: "anthropic",
    name: "Anthropic",
    baseUrl: "https://api.anthropic.com",
    description: "Claude family of models with Anthropic Messages API.",
  },
  {
    slug: "google-gemini",
    name: "Google Gemini",
    baseUrl: "https://generativelanguage.googleapis.com/v1beta/openai",
    description: "Google Gemini models through the OpenAI-compatible endpoint.",
  },
  {
    slug: "groq",
    name: "Groq",
    baseUrl: "https://api.groq.com/openai/v1",
    description: "Fast inference for supported open-source models.",
  },
  {
    slug: "mistral",
    name: "Mistral AI",
    baseUrl: "https://api.mistral.ai/v1",
    description: "Mistral's language and coding models.",
  },
  {
    slug: "openrouter",
    name: "OpenRouter",
    baseUrl: "https://openrouter.ai/api/v1",
    description: "Unified API to access models from multiple providers.",
  },
  {
    slug: "deepseek",
    name: "DeepSeek",
    baseUrl: "https://api.deepseek.com",
    description: "DeepSeek reasoning and general-purpose models.",
  },
  {
    slug: "xai",
    name: "xAI",
    baseUrl: "https://api.x.ai/v1",
    description: "Grok models from xAI.",
  },
  {
    slug: "cerebras",
    name: "Cerebras",
    baseUrl: "https://api.cerebras.ai/v1",
    description: "High-speed inference powered by Cerebras hardware.",
  },
  {
    slug: "together-ai",
    name: "Together AI",
    baseUrl: "https://api.together.ai/v1",
    description: "Hosted inference for a wide range of open-source models.",
  },
  {
    slug: "fireworks-ai",
    name: "Fireworks AI",
    baseUrl: "https://api.fireworks.ai/inference/v1",
    description: "Optimized inference and deployment for AI models.",
  },
  {
    slug: "perplexity",
    name: "Perplexity",
    baseUrl: "https://api.perplexity.ai",
    description: "Search-focused AI models and inference APIs.",
  },
  {
    slug: "cohere",
    name: "Cohere",
    baseUrl: "https://api.cohere.com/compatibility/v1",
    description: "Command models and enterprise AI capabilities.",
  },
  {
    slug: "deepinfra",
    name: "DeepInfra",
    baseUrl: "https://api.deepinfra.com/v1/openai",
    description: "Hosted inference for open-source AI models.",
  },
  {
    slug: "hugging-face",
    name: "Hugging Face",
    baseUrl: "https://router.huggingface.co/v1",
    description: "Inference API for models available through Hugging Face.",
  },
  {
    slug: "nvidia-nim",
    name: "NVIDIA NIM",
    baseUrl: "https://integrate.api.nvidia.com/v1",
    description: "Inference microservices powered by NVIDIA.",
  },
  {
    slug: "novita-ai",
    name: "Novita AI",
    baseUrl: "https://api.novita.ai/openai/v1",
    description: "Hosted inference for open-source models.",
  },
  {
    slug: "qwen",
    name: "Alibaba Qwen",
    baseUrl: "https://dashscope.aliyuncs.com/compatible-mode/v1",
    description: "Qwen models through Alibaba Cloud Model Studio.",
  },
  {
    slug: "moonshot",
    name: "Moonshot AI",
    baseUrl: "https://api.moonshot.ai/v1",
    description: "Kimi models from Moonshot AI.",
  },
  {
    slug: "z-ai",
    name: "Z.ai",
    baseUrl: "https://api.z.ai/api/paas/v4/",
    description: "GLM family of models.",
  },
  {
    slug: "sambanova",
    name: "SambaNova",
    baseUrl: "https://api.sambanova.ai/v1",
    description: "High-performance inference for open-source models.",
  },
  {
    slug: "ai21",
    name: "AI21 Labs",
    baseUrl: "https://api.ai21.com/studio/v1",
    description: "AI21 language models and APIs.",
  },
  {
    slug: "minimax",
    name: "MiniMax",
    baseUrl: "https://api.minimax.io/v1",
    description: "MiniMax language and multimodal models.",
  },
  {
    slug: "github-models",
    name: "GitHub Models",
    baseUrl: "https://models.github.ai/inference",
    description: "Access supported AI models through GitHub Models.",
  },
];

async function main() {
  console.log("Seeding provider catalog...");

  for (const provider of providers) {
    await prisma.commonProvider.upsert({
      where: { slug: provider.slug },
      update: {
        name: provider.name,
        baseUrl: provider.baseUrl,
        description: provider.description,
      },
      create: {
        ...provider,
        models: [],
      },
    });

    console.log(`✓ ${provider.name}`);
  }

  console.log(`\nSuccessfully seeded ${providers.length} providers.`);
}

main()
  .catch((error) => {
    console.error("Provider seed failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
