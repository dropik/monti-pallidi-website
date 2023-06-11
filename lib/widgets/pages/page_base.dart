import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import 'package:monti_pallidi_website/widgets/app_bar/mobile_actions.dart';
import 'package:monti_pallidi_website/widgets/app_bar/website_app_bar.dart';

class PageBase extends StatefulWidget {
  final GoRouterState state;
  final Widget child;

  const PageBase({
    super.key,
    required this.state,
    required this.child,
  });

  @override
  State<StatefulWidget> createState() => _PageBaseState();
}

class _PageBaseState extends State<PageBase> {
  bool mobileOpen = false;

  @override
  Widget build(BuildContext context) {
    final isMobile = MediaQuery.of(context).size.width <= 1100;
    return Scaffold(
      appBar: WebsiteAppBar(
        state: widget.state,
        isMobile: isMobile,
        mobileOpen: mobileOpen,
        onMobileToggle: () {
          setState(() {
            mobileOpen = !mobileOpen;
          });
        },
      ),
      body: Stack(
        children: [
          widget.child,
          if (isMobile) ...[
            MobileActions(
              state: widget.state,
              mobileOpen: mobileOpen,
              onActionClick: () {
                setState(() {
                  mobileOpen = false;
                });
              },
            ),
          ],
        ],
      ),
    );
  }
}
