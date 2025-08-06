# locale-translator

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/tanoielis/locale-translator.git)

Generate locale translations.

This is a basic web application that let's the user 

1) upload a template messages file (use a nested message style https://next-intl.dev/docs/usage/messages#structuring-messages)
i.e. 
``` en.json
{
  "hero": {
    "title": "Hello world!",
    "description": "I am a test!"
  }
}
```

2) select their desired locale translations
[it, zh, ko, ...]

3) translate the template into each locale using a multilingual LLM model

Currently the application uses @cf/meta/llama-3.1-8b-instruct-fast to translate the template.

Demo available at https://locale-translator.allelis.workers.dev/
