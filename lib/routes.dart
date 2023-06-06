import 'package:go_router/go_router.dart';
import 'package:monti_pallidi_website/widgets/activities_page.dart';
import 'package:monti_pallidi_website/widgets/contact_us_page.dart';
import 'package:monti_pallidi_website/widgets/page_base.dart';
import 'package:monti_pallidi_website/widgets/rifugio_page.dart';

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
