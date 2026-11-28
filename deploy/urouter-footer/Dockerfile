# Footer assets only. The root Dockerfile remains the normal full build.
FROM ps4ygaedyqfjfqm1wqccms31:6b4fe493d852729cc179421a1efe6724f1cf38d7
USER root
COPY frontend/src/resources/urouter-footer.js /app/public/resources/urouter-footer.js
COPY frontend/src/resources/urouter/ /app/public/resources/urouter/
COPY deploy/urouter-footer/patch.cjs /tmp/patch-urouter-footer.cjs
RUN node /tmp/patch-urouter-footer.cjs /app/public bch d8c9b510f63b27b7 && rm /tmp/patch-urouter-footer.cjs
USER node
