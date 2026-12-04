'use client';

import { useCallback, useEffect, useState } from 'react';
import { useAuth } from '@/components/auth/auth-provider';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

type UserRow = {
  id: string;
  email: string;
  status: string;
  createdAt: string;
};

type PermissionMatrix = {
  actorRoles: string[];
  roles: string[];
  permissions: Record<string, string[]>;
  grantablePermissions: string[];
};

function errorMessage(error: unknown, fallback: string): string {
  return error instanceof Error ? error.message : fallback;
}

export default function AdminRoles() {
  const { session, client } = useAuth();
  const [matrix, setMatrix] = useState<PermissionMatrix | null>(null);
  const [users, setUsers] = useState<UserRow[]>([]);
  const [search, setSearch] = useState('');
  const [selectedUserId, setSelectedUserId] = useState('');
  const [grants, setGrants] = useState<string[]>([]);
  const [reason, setReason] = useState('');
  const [transfer, setTransfer] = useState({ targetUserId: '', password: '', reason: '' });
  const [message, setMessage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const isOwner = Boolean(matrix?.actorRoles.includes('owner'));

  const loadMatrix = useCallback(async () => {
    if (!client) return;
    try {
      setMatrix(await client.adminRolePermissions());
    } catch (error) {
      setMessage(errorMessage(error, 'Unable to load the permission matrix.'));
    }
  }, [client]);

  const loadUsers = useCallback(async () => {
    if (!client) return;
    try {
      const result = await client.adminListUsers(1, 50, { search: search.trim() || undefined });
      setUsers(result.users ?? []);
    } catch (error) {
      setMessage(errorMessage(error, 'Unable to load users.'));
    }
  }, [client, search]);

  const loadGrants = useCallback(
    async (userId: string) => {
      if (!client || !userId) {
        setGrants([]);
        return;
      }
      try {
        const result = await client.adminListPermissionGrants(userId);
        setGrants(result.grants ?? []);
      } catch (error) {
        setMessage(errorMessage(error, 'Unable to load permission grants.'));
      }
    },
    [client],
  );

  useEffect(() => {
    void loadMatrix();
  }, [loadMatrix]);

  useEffect(() => {
    const timer = window.setTimeout(() => void loadUsers(), 250);
    return () => window.clearTimeout(timer);
  }, [loadUsers]);

  useEffect(() => {
    if (selectedUserId) void loadGrants(selectedUserId);
  }, [selectedUserId, loadGrants]);

  if (!session) return null;

  const run = async (label: string, action: () => Promise<unknown>, after?: () => void) => {
    setBusy(true);
    setMessage(null);
    try {
      await action();
      setMessage(`${label} succeeded.`);
      after?.();
    } catch (error) {
      setMessage(`${label} failed: ${errorMessage(error, 'Request rejected.')}`);
    } finally {
      setBusy(false);
    }
  };

  const toggleGrant = (permission: string) => {
    setGrants((current) =>
      current.includes(permission)
        ? current.filter((value) => value !== permission)
        : [...current, permission],
    );
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-6 py-8 lg:px-8 lg:py-12">
      <div>
        <h1 className="text-3xl font-bold text-veyra-navy">Roles &amp; permissions</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Roles and permissions are enforced by the Platform and the database. Client state never grants access.
        </p>
      </div>

      {message && (
        <div className="rounded-lg border border-border bg-secondary/50 px-4 py-3 text-sm" role="status">
          {message}
        </div>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Provision the configured owner</CardTitle>
          <CardDescription>
            Idempotent and server-side. The designated email must be registered and verified.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button
            disabled={!client || busy}
            onClick={() =>
              void run('Owner provisioning', async () => client?.adminEnsureOwner(), loadMatrix)
            }
          >
            Provision owner
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Users and administrator roles</CardTitle>
          <CardDescription>Search accounts, then assign or remove administrator access.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="max-w-sm">
            <Label htmlFor="role-user-search">Search by email</Label>
            <Input
              id="role-user-search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="name@example.com"
            />
          </div>

          <div className="divide-y divide-border rounded-lg border border-border">
            {users.length === 0 && (
              <p className="px-4 py-6 text-sm text-muted-foreground">No matching accounts.</p>
            )}
            {users.map((user) => (
              <div key={user.id} className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">{user.email}</p>
                  <p className="text-xs text-muted-foreground">
                    {user.id} · joined {new Date(user.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={user.status === 'active' ? 'default' : 'secondary'}>{user.status}</Badge>
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={!client || busy}
                    onClick={() =>
                      void run(
                        'Assign admin',
                        async () => client?.adminAssignRole({ userId: user.id, role: 'admin' }),
                        loadUsers,
                      )
                    }
                  >
                    Make admin
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={!client || busy}
                    onClick={() =>
                      void run(
                        'Remove admin',
                        async () => client?.adminRevokeRole({ userId: user.id, role: 'admin' }),
                        loadUsers,
                      )
                    }
                  >
                    Remove admin
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={!client || busy}
                    onClick={() => setSelectedUserId(user.id)}
                  >
                    Permissions
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {isOwner && (
        <Card>
          <CardHeader>
            <CardTitle>Delegated permissions</CardTitle>
            <CardDescription>
              Grant additional permissions to an administrator. Ownership transfer cannot be delegated.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="max-w-md">
              <Label htmlFor="grant-user">Administrator</Label>
              <select
                id="grant-user"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                value={selectedUserId}
                onChange={(event) => setSelectedUserId(event.target.value)}
              >
                <option value="">Select a user</option>
                {users.map((user) => (
                  <option key={user.id} value={user.id}>
                    {user.email}
                  </option>
                ))}
              </select>
            </div>

            {selectedUserId && (
              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {(matrix?.grantablePermissions ?? []).map((permission) => (
                  <label key={permission} className="flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={grants.includes(permission)}
                      onChange={() => toggleGrant(permission)}
                    />
                    {permission}
                  </label>
                ))}
              </div>
            )}

            {selectedUserId && (
              <div className="max-w-md">
                <Label htmlFor="grant-reason">Reason</Label>
                <Input
                  id="grant-reason"
                  value={reason}
                  onChange={(event) => setReason(event.target.value)}
                  placeholder="Why these permissions are needed"
                />
              </div>
            )}

            <Button
              disabled={!client || busy || !selectedUserId}
              onClick={() =>
                void run(
                  'Update permissions',
                  async () =>
                    client?.adminReplacePermissionGrants({
                      userId: selectedUserId,
                      permissions: grants,
                      reason: reason || undefined,
                    }),
                  () => void loadGrants(selectedUserId),
                )
              }
            >
              Save permissions
            </Button>
          </CardContent>
        </Card>
      )}

      {isOwner && (
        <Card>
          <CardHeader>
            <CardTitle>Transfer ownership</CardTitle>
            <CardDescription>
              Requires the current owner&apos;s password and a verified target account. The current owner is
              downgraded to admin and every step is audited.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-2">
            <div>
              <Label htmlFor="transfer-target">New owner user ID</Label>
              <Input
                id="transfer-target"
                value={transfer.targetUserId}
                onChange={(event) => setTransfer({ ...transfer, targetUserId: event.target.value })}
                placeholder="uuid"
              />
            </div>
            <div>
              <Label htmlFor="transfer-password">Your password</Label>
              <Input
                id="transfer-password"
                type="password"
                value={transfer.password}
                onChange={(event) => setTransfer({ ...transfer, password: event.target.value })}
              />
            </div>
            <div className="md:col-span-2">
              <Label htmlFor="transfer-reason">Reason</Label>
              <Input
                id="transfer-reason"
                value={transfer.reason}
                onChange={(event) => setTransfer({ ...transfer, reason: event.target.value })}
                placeholder="Recorded in the audit log"
              />
            </div>
            <div>
              <Button
                variant="destructive"
                disabled={!client || busy || transfer.reason.trim().length < 5}
                onClick={() =>
                  void run('Ownership transfer', async () =>
                    client?.adminTransferOwnership({
                      targetUserId: transfer.targetUserId,
                      password: transfer.password,
                      reason: transfer.reason,
                    }),
                  )
                }
              >
                Transfer ownership
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {matrix && (
        <Card>
          <CardHeader>
            <CardTitle>Permission matrix</CardTitle>
            <CardDescription>Baseline permissions by role, from the Platform.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {matrix.roles.map((role) => (
                <div key={role}>
                  <p className="text-sm font-semibold text-veyra-navy">{role}</p>
                  <p className="text-xs text-muted-foreground">
                    {(matrix.permissions[role] ?? []).join(', ') || 'No baseline permissions'}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
