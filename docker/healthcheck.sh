#!/usr/bin/env sh
# Responde 0 quando o nginx (porta 5000) devolve a página de login do Studio.
set -e
node -e "require('http').get('http://127.0.0.1:5000/auth',r=>process.exit(r.statusCode<500?0:1)).on('error',()=>process.exit(1))"
