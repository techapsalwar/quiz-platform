@component('mail::message')
# Verify Your School

Hello {{ $admin_name }},

Welcome to Nexus Quiz! To complete your {{ $school_name }} registration, please verify your email address by clicking the button below.

@component('mail::button', ['url' => $verification_url])
Verify Email Address
@endcomponent

**This link will expire on {{ $expires_at }}**

If you didn't create this account, no further action is required.

---

**Need help?**  
If the button above doesn't work, copy and paste this link into your browser:  
{{ $verification_url }}

Thanks,  
**The Nexus Quiz Team**

@endcomponent
