import 'models.dart';

final User user_0 = User(
    name: const Name(first: 'Me', last: ''),
    avatarUrl: 'avatar_1.png',
    lastActive: DateTime.now());

final User user_1 = User(
    name: const Name(first: 'Ivan', last: ''),
    avatarUrl: 'avatar_2.png',
    lastActive: DateTime.now());

final User user_2 = User(
    name: const Name(first: 'Lena', last: ''),
    avatarUrl: 'avatar_3.png',
    lastActive: DateTime.now());

final User user_3 = User(
    name: const Name(first: 'Petya', last: ''),
    avatarUrl: 'avatar_4.png',
    lastActive: DateTime.now());

final User user_4 = User(
    name: const Name(first: 'Sveta', last: ''),
    avatarUrl: 'avatar_5.png',
    lastActive: DateTime.now());

final List<Email> emails = [
  Email(
      sender: user_1,
      recipients: [],
      subject: 'Hey there!',
      content: 'Hey whazzup???'),
  Email(
      sender: user_2,
      recipients: [],
      subject: 'Let\'s go out!',
      content: 'Hey whazzup???'),
  Email(
      sender: user_3,
      recipients: [],
      subject: 'Saw this shit???!',
      content: 'Hey whazzup???',
      attachments: [const Attachment(url: 'thumbnail_1.png')]),
  Email(
      sender: user_4,
      recipients: [],
      subject: 'Volunteer EMT with me?',
      content:
          'What do you think about training to be volunteer EMTs? We could do it together for moral support. Think about it??'),
];

final List<Email> replies = [
  Email(
      sender: user_2,
      recipients: [user_3, user_2],
      subject: 'Let\'s go out!',
      content: 'Yeaaaaah!'),
  Email(
      sender: user_0,
      recipients: [user_3, user_2],
      subject: 'Saw this shit???!',
      content: 'That\'s crazy yoooooo!'),
];
