#!/bin/bash
for slug in outline lesson-1 lesson-2 lesson-3 lesson-4 lesson-5 lesson-6 lesson-7 lesson-8; do
  STATUS=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/lessons/$slug)
  echo "$slug: $STATUS"
done
