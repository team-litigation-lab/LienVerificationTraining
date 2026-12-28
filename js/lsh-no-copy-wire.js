/* 🛡 Tells js/lsh-no-copy.js who is signed in, so a trainee can't reproduce the course material (watermark with their
   name, no copy / right-click / print / screenshot shortcuts) while a trainer or admin stays unrestricted.
   Every change of who is signed in ends in render() (the Portal ticket, the admin password, a restored token, Log out),
   so this wraps render() and reads the page's state after each draw:
     • a trainee session (state.traineeId, not an admin)        → lshNoCopy.setUser({ role: "trainee", name })
     • an admin / trainer token (state.isAdmin, open mode too)   → lshNoCopy.setUser({ role: "trainer" })
     • nobody signed in, or the sign-in card                      → lshNoCopy.setUser(null)
   A trainer viewing a trainee's work stays an admin, so stays unrestricted. Loaded after the page's main script. */
(function(){
  if(!window.lshNoCopy || typeof window.render !== "function") return;
  var last = "";
  function nameOf(st){
    var n = st.trainee && st.trainee.name ? String(st.trainee.name) : "";
    if(!n || n === st.traineeId) n = String(st.traineeId || "").split("--")[0].replace(/[-_]+/g, " ");   // "ada-lovelace--b1" → "ada lovelace"
    return n.trim();
  }
  function sync(){
    var st = window.state; if(!st) return;
    var user = null;
    if(st.isAdmin) user = { role: "trainer" };
    else if(st.traineeId && st.view !== "login" && st.view !== "boot") user = { role: "trainee", name: nameOf(st) };
    var key = user ? user.role + "|" + (user.name || "") : "";
    if(key === last) return;
    last = key;
    window.lshNoCopy.setUser(user);
  }
  var draw = window.render;
  window.render = function(){
    try{ return draw.apply(this, arguments); }
    finally{ try{ sync(); }catch(e){} }
  };
  sync();
})();
