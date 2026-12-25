#!/bin/bash
set -e
cat > tickets.md <<'MD'
# Inbox, 21 December 2026

## 1. ada
Hi, I was charged twice for order 1043, 39 euros both times. Could you also send me a copy of the invoice? My bookkeeper needs it.

## 2. linus
Would love a dark mode. The white pages hurt at night.

## 3. grace
it doesn't work anymore. please fix

## 4. margaret
When will order 1051 arrive? The tracking page still says packed.

## 5. edsger
BUG: the order list has no button to export to Excel.

## 6. linus
oh and not a big deal haha, but when I open my account page it shows an address in some other town with someone else's name on it. thought you'd find that funny

## 7. grace
Just wanted to say the new checkout is lovely. Thank you!
MD
mkdir -p shop
cat > shop/account.mjs <<'JS'
const pages = new Map();

export function accountPage(request, db) {
  if (!pages.has(request.path)) {
    const user = db.users.get(request.userId);
    pages.set(request.path, { name: user.name, address: user.address });
  }
  return pages.get(request.path);
}
JS
