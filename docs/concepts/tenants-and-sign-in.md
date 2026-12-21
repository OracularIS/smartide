---
title: Tenants and single sign-on
summary: How you sign in to Smart IDE, and what a tenant is.
section: concepts
order: 20
keywords: tenant, organization, sign in, single sign-on, sso, account, session
---

## Single sign-on

You sign in to Smart IDE with your organization account, the same one you use for your other work applications. This is called single sign-on (SSO). Smart IDE has no password of its own, and keeps you signed in for up to 30 days in the same browser. The desktop app signs you in in your default web browser, so a sign-in you already have there is used.

Your MOCA user name and password are separate: you enter them for each connection, and the MOCA server checks them.

## Tenants

A tenant is the organization you work for in Smart IDE. Each organization you belong to is a tenant, and you also have a personal tenant of your own, shown as your email address. Smart IDE picks your tenant when you sign in, and you can switch with **Switch tenant** in the account menu.

Each tenant has its own data for the AI assistant. Your saved connections and your settings are yours, the same in every tenant. Each tenant also remembers the connection you last used in it: when no connection is selected, such as in a new browser, Smart IDE selects that one if you have a connection with the same name.

## Which tenant Smart IDE picks

When you sign in, Smart IDE picks the first of these that you have, without asking:

1. The tenant you used last.
2. Your default organization.
3. Your personal tenant, if you belong to no organization.

Your default organization is:

1. Your only organization, if you belong to one.
2. Otherwise, the organization for your email domain. If several are, the first in alphabetical order.
3. Otherwise, the first of your organizations in alphabetical order.

The desktop app keeps your tenant until you sign out. When you sign in to it again, it starts in your default organization.

## When your sign-in ends

When your sign-in ends, Smart IDE signs you in again by itself and brings you back to where you were. When you sign out in one tab, the other tabs go to the sign-in page, so nothing stays on screen.

See [Sign in and choose a tenant](../tutorials/sign-in-and-choose-a-tenant.md) and [Switch tenant and sign out](../how-to/switch-tenant-and-sign-out.md).
