# Footer assets only. The root Dockerfile remains the normal full build.
FROM ps4ygaedyqfjfqm1wqccms31:11497f08cb1a1db727cf8667efc02666af9103da
USER root
COPY frontend/src/resources/urouter-footer.js /app/public/resources/urouter-footer.js
COPY frontend/src/resources/urouter/ /app/public/resources/urouter/
COPY deploy/urouter-footer/patch.cjs /tmp/patch-urouter-footer.cjs
RUN node /tmp/patch-urouter-footer.cjs /app/public bch 22a4362d9760c10e && rm /tmp/patch-urouter-footer.cjs
USER node
