-- Wait a moment or configure directly. MySQL will automatically attempt connection retries.
CHANGE REPLICATION SOURCE TO
  SOURCE_HOST='db-master',
  SOURCE_USER='replicator',
  SOURCE_PASSWORD='repl_password',
  SOURCE_SSL=0,
  GET_SOURCE_PUBLIC_KEY=1;
START REPLICA;
