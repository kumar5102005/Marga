import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { corsHeaders } from "./cors.ts";

// Initialize Supabase client
const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
const supabase = createClient(supabaseUrl, supabaseServiceKey);

interface UserProfile {
  id: string;
  email: string;
  name: string;
  class: '10' | '12';
  location?: {
    state: string;
    city: string;
  };
  quiz_results?: {
    interests: string[];
    strengths: string[];
    scores: Record<string, number>;
  };
  goals?: {
    primary_goal: string;
    specific_careers: string[];
    study_preferences: string[];
  };
  saved_courses: string[];
  saved_colleges: string[];
  created_at: string;
  updated_at: string;
}

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const url = new URL(req.url);
    const path = url.pathname.replace('/make-server-a7fa52d9', '');

    // Get auth token from header
    const authHeader = req.headers.get('Authorization');
    const token = authHeader?.replace('Bearer ', '');

    // Protected routes that require authentication
    const protectedRoutes = ['/profile', '/update-profile', '/save-college', '/save-course'];
    const isProtectedRoute = protectedRoutes.some(route => path.startsWith(route));

    let userId = null;
    if (isProtectedRoute && token) {
      const { data: { user }, error } = await supabase.auth.getUser(token);
      if (error || !user) {
        return new Response(
          JSON.stringify({ error: 'Unauthorized' }), 
          { 
            status: 401, 
            headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
          }
        );
      }
      userId = user.id;
    }

    // Routes
    switch (path) {
      case '/health':
        return new Response(
          JSON.stringify({ status: 'healthy', timestamp: new Date().toISOString() }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );

      case '/profile':
        if (req.method === 'GET') {
          const { data, error } = await supabase
            .from('user_profiles')
            .select('*')
            .eq('id', userId)
            .single();

          if (error) {
            return new Response(
              JSON.stringify({ error: error.message }),
              { 
                status: 400, 
                headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
              }
            );
          }

          return new Response(
            JSON.stringify({ profile: data }),
            { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
          );
        }
        break;

      case '/update-profile':
        if (req.method === 'POST') {
          const updates = await req.json();
          
          const { error } = await supabase
            .from('user_profiles')
            .update({
              ...updates,
              updated_at: new Date().toISOString()
            })
            .eq('id', userId);

          if (error) {
            return new Response(
              JSON.stringify({ error: error.message }),
              { 
                status: 400, 
                headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
              }
            );
          }

          return new Response(
            JSON.stringify({ success: true, message: 'Profile updated successfully' }),
            { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
          );
        }
        break;

      case '/save-college':
        if (req.method === 'POST') {
          const { collegeName } = await req.json();
          
          // Get current saved colleges
          const { data: profile } = await supabase
            .from('user_profiles')
            .select('saved_colleges')
            .eq('id', userId)
            .single();

          const savedColleges = profile?.saved_colleges || [];
          const updatedColleges = savedColleges.includes(collegeName) 
            ? savedColleges.filter((c: string) => c !== collegeName)
            : [...savedColleges, collegeName];

          const { error } = await supabase
            .from('user_profiles')
            .update({ 
              saved_colleges: updatedColleges,
              updated_at: new Date().toISOString()
            })
            .eq('id', userId);

          if (error) {
            return new Response(
              JSON.stringify({ error: error.message }),
              { 
                status: 400, 
                headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
              }
            );
          }

          return new Response(
            JSON.stringify({ 
              success: true, 
              saved: !savedColleges.includes(collegeName),
              savedColleges: updatedColleges 
            }),
            { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
          );
        }
        break;

      case '/save-course':
        if (req.method === 'POST') {
          const { courseName } = await req.json();
          
          // Get current saved courses
          const { data: profile } = await supabase
            .from('user_profiles')
            .select('saved_courses')
            .eq('id', userId)
            .single();

          const savedCourses = profile?.saved_courses || [];
          const updatedCourses = savedCourses.includes(courseName) 
            ? savedCourses.filter((c: string) => c !== courseName)
            : [...savedCourses, courseName];

          const { error } = await supabase
            .from('user_profiles')
            .update({ 
              saved_courses: updatedCourses,
              updated_at: new Date().toISOString()
            })
            .eq('id', userId);

          if (error) {
            return new Response(
              JSON.stringify({ error: error.message }),
              { 
                status: 400, 
                headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
              }
            );
          }

          return new Response(
            JSON.stringify({ 
              success: true, 
              saved: !savedCourses.includes(courseName),
              savedCourses: updatedCourses 
            }),
            { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
          );
        }
        break;

      case '/analytics':
        if (req.method === 'GET') {
          // Get some basic analytics
          const { data: totalUsers } = await supabase
            .from('user_profiles')
            .select('id', { count: 'exact', head: true });

          const { data: class10Users } = await supabase
            .from('user_profiles')
            .select('id', { count: 'exact', head: true })
            .eq('class', '10');

          const { data: class12Users } = await supabase
            .from('user_profiles')
            .select('id', { count: 'exact', head: true })
            .eq('class', '12');

          return new Response(
            JSON.stringify({
              totalUsers: totalUsers?.length || 0,
              class10Users: class10Users?.length || 0,
              class12Users: class12Users?.length || 0,
              timestamp: new Date().toISOString()
            }),
            { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
          );
        }
        break;

      default:
        return new Response(
          JSON.stringify({ error: 'Not Found' }),
          { 
            status: 404, 
            headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
          }
        );
    }

    return new Response(
      JSON.stringify({ error: 'Method not allowed' }),
      { 
        status: 405, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );

  } catch (error) {
    console.error('Server error:', error);
    return new Response(
      JSON.stringify({ error: 'Internal server error', details: error.message }),
      { 
        status: 500, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );
  }
});