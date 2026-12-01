"""Stripe billing scaffold (subscriptions + usage metering)."""
import os
import stripe
from fastapi import APIRouter, Depends, HTTPException, Request
from pydantic import BaseModel
from .auth import get_current_user  # adjust import if needed

stripe.api_key = os.getenv("STRIPE_SECRET_KEY")
STRIPE_WEBHOOK_SECRET = os.getenv("STRIPE_WEBHOOK_SECRET")

router = APIRouter(prefix="/billing", tags=["billing"])

class CheckoutRequest(BaseModel):
    price_id: str  # e.g. price_xxx for Pro plan
    success_url: str
    cancel_url: str

@router.post("/create-checkout-session")
async def create_checkout(req: CheckoutRequest, user=Depends(get_current_user)):
    try:
        session = stripe.checkout.Session.create(
            customer_email=user.get("email", "unknown"),
            payment_method_types=["card"],
            line_items=[{"price": req.price_id, "quantity": 1}],
            mode="subscription",
            success_url=req.success_url,
            cancel_url=req.cancel_url,
            metadata={"user_email": user.get("email"), "tenant_id": user.get("tenant_id")},
        )
        return {"checkout_url": session.url}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@router.post("/webhook")
async def stripe_webhook(request: Request):
    payload = await request.body()
    sig_header = request.headers.get("stripe-signature")
    try:
        event = stripe.Webhook.construct_event(payload, sig_header, STRIPE_WEBHOOK_SECRET)
    except Exception:
        raise HTTPException(status_code=400, detail="Invalid signature")

    if event["type"] == "checkout.session.completed":
        session = event["data"]["object"]
        email = session["metadata"].get("user_email")
        # Update users_db[email]["plan"] = "pro" / active subscription
        print(f"Subscription activated for {email}")
    return {"status": "ok"}

# Usage metering example (call after each agent run)
def record_usage(user_email: str, units: int = 1):
    # Increment usage counter; enforce limits based on plan
    # Later: stripe.SubscriptionItem.create_usage_record(...)
    pass
