# Footer assets only. The root Dockerfile remains the normal full build.
FROM ps4ygaedyqfjfqm1wqccms31:8d1f8139ed219ff0bf8e8bb4cdd9e9ee15665d51
USER root
COPY adapter/bch-provider.cjs adapter/server.cjs /app/adapter/
COPY frontend/src/resources/urouter-footer.js /app/public/resources/urouter-footer.js
COPY frontend/src/resources/urouter/ /app/public/resources/urouter/
COPY deploy/urouter-footer/patch.cjs /tmp/patch-urouter-footer.cjs
RUN node /tmp/patch-urouter-footer.cjs /app/public bch 22a4362d9760c10e && rm /tmp/patch-urouter-footer.cjs
USER node
