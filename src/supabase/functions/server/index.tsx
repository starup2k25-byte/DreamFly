import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import { createClient } from "npm:@supabase/supabase-js@2.39.3";
import * as kv from "./kv_store.tsx";

const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-fa2bbdc2/health", (c) => {
  return c.json({ status: "ok" });
});

// Signup endpoint
app.post("/make-server-fa2bbdc2/signup", async (c) => {
  try {
    const body = await c.req.json();
    const { email, password, name, username, gender, age } = body;

    console.log(`Signup request received for email: ${email}`);

    // Validate input
    if (!email || !password || !name || !username || !gender || !age) {
      console.error("Signup validation failed: Missing required fields");
      return c.json({ error: "All fields are required" }, 400);
    }

    // Check if username already exists
    const existingUsername = await kv.get(`username:${username}`);
    if (existingUsername) {
      console.error(`Signup error: Username ${username} already exists`);
      return c.json({ error: "Username already taken" }, 400);
    }

    // Create Supabase admin client
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
    );

    // Create user with Supabase Auth
    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      user_metadata: { name, username, gender, age },
      // Automatically confirm the user's email since an email server hasn't been configured.
      email_confirm: true
    });

    if (error) {
      console.error(`Supabase auth error during signup: ${error.message}`);
      return c.json({ error: error.message }, 400);
    }

    const userId = data.user.id;
    console.log(`User created with ID: ${userId}`);

    // Store user profile in KV store
    await kv.set(`user:${userId}`, {
      id: userId,
      email,
      name,
      username,
      gender,
      age,
      createdAt: new Date().toISOString(),
    });

    // Store username mapping for quick lookup
    await kv.set(`username:${username}`, userId);
    
    // Store email to username mapping for login
    await kv.set(`email:${email}`, username);

    console.log(`User profile stored successfully for ${username}`);
    return c.json({ 
      message: "Account created successfully", 
      userId,
      username 
    });
  } catch (err) {
    console.error(`Error during signup process: ${err}`);
    return c.json({ error: "An error occurred during signup" }, 500);
  }
});

// Get user profile endpoint
app.get("/make-server-fa2bbdc2/user/:userId", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const userId = c.req.param('userId');

    // Verify user is authenticated
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
    );

    const { data: { user }, error } = await supabase.auth.getUser(accessToken ?? '');
    if (!user || error) {
      console.error(`Unauthorized access attempt to user profile: ${error?.message}`);
      return c.json({ error: 'Unauthorized' }, 401);
    }

    // Get user profile from KV store
    const userProfile = await kv.get(`user:${userId}`);
    
    if (!userProfile) {
      console.error(`User profile not found for userId: ${userId}`);
      return c.json({ error: 'User not found' }, 404);
    }

    console.log(`User profile retrieved successfully for userId: ${userId}`);
    return c.json({ user: userProfile });
  } catch (err) {
    console.error(`Error retrieving user profile: ${err}`);
    return c.json({ error: "An error occurred" }, 500);
  }
});

Deno.serve(app.fetch);