db = db.getSiblingDB('dali');
db.createUser({
  user: 'dali',
  pwd: 'dali',
  roles: [
    {
      role: 'readWrite',
      db: 'samer'
    }
  ]
});
