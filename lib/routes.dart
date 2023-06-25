import 'package:flutter/cupertino.dart';
import 'package:go_router/go_router.dart';
import 'package:monti_pallidi_website/widgets/pages/page_base.dart';

final routes = GoRouter(
  initialLocation: '/rifugio',
  routes: [
    ShellRoute(
      builder: (context, state, child) => PageBase(state: state, child: child),
      routes: <RouteBase>[
        GoRoute(
          path: '/rifugio',
          builder: (context, state) => Container(),
        ),
        GoRoute(
          path: '/activities',
          builder: (context, state) => Container(),
        ),
        GoRoute(
          path: '/contactus',
          builder: (context, state) => Container(),
        ),
      ],
    ),
  ],
);
