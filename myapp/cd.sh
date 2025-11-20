#!/bin/bash

echo "Installing all missing dependencies..."

npm install \
  lucide-react \
  react-hook-form \
  zod \
  @hookform/resolvers \
  date-fns \
  @radix-ui/react-toast \
  class-variance-authority \
  @radix-ui/react-select \
  @radix-ui/react-slot \
  clsx \
  tailwind-merge \
  @radix-ui/react-alert-dialog \
  @radix-ui/react-separator \
  @radix-ui/react-tabs \
  @radix-ui/react-switch \
  @radix-ui/react-label \
  @radix-ui/react-dropdown-menu \
  @radix-ui/react-checkbox \
  @radix-ui/react-popover \
  react-day-picker \
  @radix-ui/react-dialog \
  @radix-ui/react-aspect-ratio \
  @radix-ui/react-avatar \
  @radix-ui/react-tooltip

echo "✅ All dependencies installed!"