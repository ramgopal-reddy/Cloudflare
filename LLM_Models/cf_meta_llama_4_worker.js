export default {
  async fetch(request, env) {

    if (request.method !== "POST") {
      return new Response(
        JSON.stringify({ error: "Use POST request" }),
        { status: 405 }
      );
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return new Response(
        JSON.stringify({ error: "Invalid JSON body" }),
        { status: 400 }
      );
    }

    // if (!body.text) {
    //   return new Response(
    //     JSON.stringify({ error: "Missing text field" }),
    //     { status: 400 }
    //   );
    // }

    try {
      const result = await env.AIMETA.run(      // Bind the AIMETA key in cloudflare
        "@cf/meta/llama-4-scout-17b-16e-instruct",body
      );

      return new Response(JSON.stringify(result), {
        headers: { "Content-Type": "application/json" }
      });

    } catch (err) {
      return new Response(
        JSON.stringify({ error: err.message }),
        { status: 500 }
      );
    }
  }
};
