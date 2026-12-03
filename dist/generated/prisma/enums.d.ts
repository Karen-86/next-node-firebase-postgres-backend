export declare const BlogStatus: {
    readonly DRAFT: 'DRAFT';
    readonly PUBLISHED: 'PUBLISHED';
    readonly SCHEDULED: 'SCHEDULED';
    readonly ARCHIVED: 'ARCHIVED';
    readonly DELETED: 'DELETED';
};
export type BlogStatus = (typeof BlogStatus)[keyof typeof BlogStatus];
export declare const UserRole: {
    readonly user: 'user';
    readonly moderator: 'moderator';
    readonly admin: 'admin';
    readonly superAdmin: 'superAdmin';
};
export type UserRole = (typeof UserRole)[keyof typeof UserRole];
//# sourceMappingURL=enums.d.ts.map