export default {
	async fetch(request, env, ctx) {
		if (request.method === "POST" && new URL(request.url).pathname === "/translate") {
			try {
				const formData = await request.formData();
				const file = formData.get("jsonFile");
				const targetLocales = formData.getAll("locales");

				if (!(file instanceof File)) {
					return new Response("Invalid file upload.", { status: 400 });
				}

				const jsonText = await file.text();
				let sourceData;
				try {
					sourceData = JSON.parse(jsonText);
				} catch {
					return new Response("Invalid JSON file.", { status: 400 });
				}

				const results: Record<string, any> = {};

				for (const locale of targetLocales) {
					const prompt = `
Translate the following JSON from English to ${locale}.
Do not translate any keys, only translate the string values.
Return only the translated JSON, no explanations or extra text.

Here is the JSON to translate:
${jsonText}
          `.trim();

					const aiResponse = await env.AI.run("@cf/meta/llama-3.1-8b-instruct-fast" as any
						, {
							prompt,
							max_tokens: 3000,
							temperature: 0.4,
						});

					// Extract text output from the response
					const jsonString = aiResponse.response;

					console.log(aiResponse);

					if (!jsonString) {
						throw new Error("No assistant message content found.");
					}

					try {
						results[locale as string] = JSON.parse(jsonString);
					} catch (err) {
						console.error(err);
						return new Response("Could not parse JSON.", { status: 500 });
					}
				}

				return new Response(JSON.stringify(results, null, 2), {
					headers: { "Content-Type": "application/json" },
				});

			} catch (err) {
				console.error(err);
				return new Response("Internal Server Error", { status: 500 });
			}
		}
		return new Response("Not Found", { status: 404 });
	},
} satisfies ExportedHandler<Env>;
