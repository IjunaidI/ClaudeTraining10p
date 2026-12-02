# PEARL-102: Tax on invoices does not match Finance's numbers

**Type:** Bug · **Priority:** High · **Reporter:** Farid (Finance)

Our month-end check recalculates tax for every invoice and a good number of them are off.
Usually it is a cent. On orders that used a discount code it is a lot more: order 1002 (one Desk Lamp, code WELCOME10)
shows $2.89 tax and we get $2.60.

Order 1009 (Gel Pens + Sticky Notes, no code) shows $0.72 and we get $0.73.

**Expected:** tax follows the pricing rules in `docs/business-rules.md`.
