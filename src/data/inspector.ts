/**
 * What the side panel shows for each screen: the Salesforce records behind it,
 * the object or API they come from, and the query a real app would run.
 * Keep this honest - only name objects and APIs the real solution would use.
 */
import type { Phase, View } from '../store';
import { articles } from './knowledge';
import {
  account,
  advisor,
  asset,
  assetDefinition,
  gallery,
  journey,
  nextEvent,
  specs,
  type CaseRecord,
  type ChatMessage
} from './records';

export type Block = { label: string; api: string; query: string; data: unknown };

type State = { phase: Phase; view: View; cases: CaseRecord[]; chat: ChatMessage[] };

export function blocksFor({ phase, view, cases, chat }: State): Block[] {
  if (phase !== 'app')
    return [
      {
        label: 'Invitation',
        api: 'Account · Invitation__c',
        query:
          'SELECT Id, FirstName, LastName, AccessStatus__c, InvitedBy__r.Name\nFROM Account WHERE Id = :invitedAccountId',
        data: {
          Id: account.Id,
          FirstName: account.FirstName,
          LastName: account.LastName,
          AccessStatus__c: phase === 'invite' ? 'Invited' : 'Activating',
          InvitedBy__r: { Name: advisor.Name, UserRole: advisor.UserRole }
        }
      },
      {
        label: 'Identity',
        api: 'Experience Cloud · Passwordless login',
        query:
          '/services/auth/headless/init/passwordless/login  (SMS OTP)\n→ Mobile SDK: biometric protection of the token',
        data: { channel: 'SMS', verified: phase !== 'invite', biometric: phase === 'welcome' }
      }
    ];

  const assetBlock: Block = {
    label: 'Asset & configuration',
    api: 'Asset',
    query: 'SELECT … FROM Asset WHERE AccountId = :accountId',
    data: asset
  };

  switch (view.tab) {
    case 'home':
      if (view.sub === 'profile')
        return [
          {
            label: 'Profile & preferences',
            api: 'Account (Person Account)',
            query: 'SELECT … FROM Account WHERE Id = :userAccountId',
            data: account
          }
        ];
      return [
        assetBlock,
        {
          label: 'Journey',
          api: 'Journey_Milestone__c',
          query:
            'SELECT Name, Date__c, Status__c FROM Journey_Milestone__c\nWHERE Asset__c = :assetId ORDER BY Date__c',
          data: journey
        },
        {
          label: 'Next appointment',
          api: 'CampaignMember · Campaign',
          query:
            "SELECT Status, Campaign.Name, Campaign.EventStart__c, Campaign.Location__c\nFROM CampaignMember WHERE ContactId = :personContactId\nAND Campaign.Type = 'Event' AND Campaign.IsActive = true",
          data: nextEvent
        }
      ];
    case 'asset':
      if (view.sub === 'specs')
        return [
          {
            label: 'Product',
            api: 'Product2',
            query: 'SELECT … FROM Product2 WHERE Id = :asset.Product2Id',
            data: assetDefinition
          },
          {
            label: 'Technical data',
            api: 'ProductAttribute / Spec__c',
            query: 'SELECT Group__c, Label__c, Value__c FROM Spec__c WHERE Product__c = :productId',
            data: specs.flatMap((g) =>
              g.rows.map(([Label__c, Value__c]) => ({ Group__c: g.title, Label__c, Value__c }))
            )
          }
        ];
      if (view.sub === 'gallery')
        return [
          {
            label: 'Images',
            api: 'ContentVersion',
            query: 'SELECT Title, VersionDataUrl FROM ContentVersion\nWHERE FirstPublishLocationId = :assetId',
            data: gallery.map(({ Id, Title, View__c }) => ({ Id, Title, View__c }))
          }
        ];
      return [assetBlock];
    case 'guides': {
      const a = articles.find((x) => x.Id === view.articleId);
      if (a)
        return [
          {
            label: 'Knowledge article',
            api: 'Knowledge__kav',
            query: `SELECT Id, Title, ArticleNumber, Body__c FROM Knowledge__kav\nWHERE UrlName = '${a.UrlName}' AND PublishStatus = 'Online'`,
            data: {
              Id: a.Id,
              ArticleNumber: a.ArticleNumber,
              Title: a.Title,
              UrlName: a.UrlName,
              DataCategory: a.Category
            }
          }
        ];
      return [
        {
          label: 'Knowledge articles',
          api: 'Knowledge__kav · data category',
          query:
            "SELECT Id, Title, Summary FROM Knowledge__kav\nWHERE PublishStatus = 'Online'\nWITH DATA CATEGORY Product__c AT Aero__c",
          data: articles.map((x) => ({ Id: x.Id, Title: x.Title, DataCategory: x.Category }))
        }
      ];
    }
    case 'advisor':
      if (view.sub === 'chat')
        return [
          {
            label: 'Messaging session',
            api: 'MessagingSession · ConversationEntry',
            query: 'Enhanced Messaging for In-App → Omni-Channel routing to the assigned advisor',
            data: chat
              .filter((m) => m.from !== 'system')
              .slice(-4)
              .map((m) => ({ ActorType: m.from === 'customer' ? 'EndUser' : 'Agent', Message: m.text }))
          }
        ];
      if (view.sub === 'requests')
        return [
          {
            label: 'Requests',
            api: 'Case',
            query: 'SELECT CaseNumber, Subject, Type, Status, Owner.Name FROM Case WHERE AccountId = :accountId',
            data: cases
          }
        ];
      return [
        {
          label: 'Advisor',
          api: 'User · AccountTeamMember',
          query:
            "SELECT User.Name, User.Title FROM AccountTeamMember\nWHERE AccountId = :accountId AND TeamMemberRole = 'Client Advisor'",
          data: advisor
        },
        {
          label: 'Open requests',
          api: 'Case',
          query: 'SELECT … FROM Case WHERE AccountId = :accountId AND IsClosed = false',
          data: cases.filter((c) => c.Status !== 'Closed')
        }
      ];
  }
}

/** Presenter shortcuts - the same views the deep links reach. */
export const JUMPS: { label: string; view: View }[] = [
  { label: 'Home', view: { tab: 'home' } },
  { label: 'Configuration', view: { tab: 'asset' } },
  { label: 'Specs', view: { tab: 'asset', sub: 'specs' } },
  { label: 'Gallery', view: { tab: 'asset', sub: 'gallery' } },
  { label: 'Guides', view: { tab: 'guides' } },
  { label: 'Advisor', view: { tab: 'advisor' } },
  { label: 'Chat', view: { tab: 'advisor', sub: 'chat' } },
  { label: 'Requests', view: { tab: 'advisor', sub: 'requests' } }
];
