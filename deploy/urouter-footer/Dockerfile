# Footer assets only. The root Dockerfile remains the normal full build.
FROM ps4ygaedyqfjfqm1wqccms31:be207126b1c9ac0c50867b1c67bdf606973f3324
USER root
COPY frontend/src/resources/urouter-footer.js /app/public/resources/urouter-footer.js
COPY frontend/src/resources/urouter/ /app/public/resources/urouter/
COPY deploy/urouter-footer/patch.cjs /tmp/patch-urouter-footer.cjs
RUN node /tmp/patch-urouter-footer.cjs /app/public bch 22a4362d9760c10e && rm /tmp/patch-urouter-footer.cjs
USER node
