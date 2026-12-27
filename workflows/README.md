# Café preorder checklist

In Prompt Studio select Automation, try the sample, then choose n8n or Make. Use the result to design a draft. The app does not connect to either service.

1. Test with a fictional form submission containing order ID TEST-001, two iced lattes and a pickup time.
2. Validate the quantity and opening hours. Route incomplete entries for review.
3. Look up the order ID before creating a pending order. Repeating TEST-001 should leave one record.
4. Ask staff to verify stock and time. Keep messages in draft until approval.
5. Simulate a failed save. Record the failure and retry with the same ID. Verify no duplicate order or confirmation is created.
