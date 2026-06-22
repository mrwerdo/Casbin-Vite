/**
 * Welcome to Cloudflare Workers! This is your first worker.
 *
 * - Run `npm run dev` in your terminal to start a development server
 * - Open a browser tab at http://localhost:8787/ to see your worker in action
 * - Run `npm run deploy` to publish your worker
 *
 * Bind resources to your worker in `wrangler.jsonc`. After adding bindings, a type definition for the
 * `Env` object can be regenerated with `npm run cf-typegen`.
 *
 * Learn more at https://developers.cloudflare.com/workers/
 */
import { newEnforcer, newModelFromString, StringAdapter } from 'casbin';

export default {
	async fetch(request, env, ctx): Promise<Response> {
		const resource = 'database';
		const action = 'read';

const model = newModelFromString(`
[request_definition]
r = sub, obj, act

[policy_definition]
p = sub, obj, act

[role_definition]
g = _, _

[policy_effect]
e = some(where (p.eft == allow))

[matchers]
m = g(r.sub, p.sub) && r.obj == p.obj && r.act == p.act
`);


		const adapter = new StringAdapter(`
p, reader, database, read
g, alice, reader
`)

		const enforcer = await newEnforcer(model, adapter)
		// await enforcer.initWithModelAndAdapter(model, adapter)
		// const enforcer = await newEnforcer(model, adapter);
		await enforcer.loadPolicy()

		// Look up user claim...
		const sub = 'alice';
		const obj = resource;
		const act = action;

		const res = await enforcer.enforce(sub, obj, act);
		console.log(sub, obj, act, res);
		if (res) {
			return new Response("Hello World! Permission granted.");
		} else {
			return new Response("Goodbye World. Permission denied.");
		}
	},
} satisfies ExportedHandler<Env>;
