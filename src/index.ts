import {Hono} from "hono";

const app = new Hono<{Bindings:Env}>();

app.get("/" , c =>{
	return c.json({hello:"world"})
})

// Module Worker
export default app;