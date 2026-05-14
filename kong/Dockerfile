FROM kong:3.4

COPY kong.yml /kong/kong.yml

USER root
RUN chmod 644 /kong/kong.yml
USER kong