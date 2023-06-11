import 'package:go_router/go_router.dart';
import 'package:monti_pallidi_website/widgets/pages/activities/activities_page.dart';
import 'package:monti_pallidi_website/widgets/pages/contact_us/contact_us_page.dart';
import 'package:monti_pallidi_website/widgets/pages/page_base.dart';
import 'package:monti_pallidi_website/widgets/pages/rifugio/rifugio_page.dart';

final routes = GoRouter(
  initialLocation: '/rifugio',
  routes: [
    ShellRoute(
      builder: (context, state, child) => PageBase(state: state, child: child),
      routes: <RouteBase>[
        GoRoute(
          path: '/rifugio',
          builder: (context, state) => const RifugioPage(),
        ),
        GoRoute(
          path: '/activities',
          builder: (context, state) => const ActivitiesPage(),
        ),
        GoRoute(
          path: '/contactus',
          builder: (context, state) => const ContactUsPage(),
        ),
      ],
    ),
  ],
);
